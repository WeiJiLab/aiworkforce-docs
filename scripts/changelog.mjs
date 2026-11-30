import { execFileSync } from "node:child_process";
import {
  closeSync,
  openSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import {
  digest,
  generatePages,
  ledger,
  readJson,
  validate,
} from "./product-changelog.mjs";

const [command, repo, reviewFile] = process.argv.slice(2);

function git(...args) {
  return execFileSync("git", ["-C", repo, ...args], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  }).trimEnd();
}

function collect(from, through) {
  const history = git("rev-list", "--first-parent", "origin/main").split("\n");
  const start = history.findIndex((sha) => digest(sha) === from);
  const end = through === undefined ? 0 : history.indexOf(through);
  if (start < 0 || end < 0 || start < end) {
    throw new Error(
      "The reviewed range must be on the first-parent history of platform origin/main. Check the checkout and fetch full history.",
    );
  }
  const range = `${history[start]}..${history[end]}`;
  const log = git(
    "log",
    "--reverse",
    "--first-parent",
    "--format=%H%x00%cs%x00%s",
    range,
  );
  const candidates = log
    ? log.split("\n").map((line) => {
        const [commit, date, subject] = line.split("\0");
        return { commit, date, subject };
      })
    : [];
  return { from, through: history[end], candidates };
}

function apply() {
  const review = readJson(reviewFile);
  const lock = new URL("product.json.lock", ledger);
  const fd = openSync(lock, "wx");
  let renamed = false;
  try {
    const data = readJson(ledger);
    if (review.from !== data.reviewedThrough)
      throw new Error("The checkpoint changed. Collect a fresh review batch.");
    if (typeof review.through !== "string" || !Array.isArray(review.entries))
      throw new Error("A review needs through and entries.");
    const { candidates } = collect(review.from, review.through);
    const dates = new Map(candidates.map(({ commit, date }) => [commit, date]));
    for (const { commit, kind, en, zh, guide } of review.entries) {
      if (!dates.has(commit))
        throw new Error(`Repeated or out-of-range review commit: ${commit}`);
      data.entries.push({
        date: dates.get(commit),
        kind,
        en,
        zh,
        ...(guide !== undefined && { guide }),
      });
      dates.delete(commit);
    }
    data.reviewedThrough = digest(review.through);
    validate(data);
    if (candidates.length === 0) return;
    writeFileSync(fd, `${JSON.stringify(data, null, 2)}\n`);
    renameSync(lock, ledger);
    renamed = true;
  } finally {
    closeSync(fd);
    // A successful rename releases the lock. Only remove a lock we still own.
    if (!renamed) rmSync(lock);
  }
}

if (command === "generate" && !repo) {
  generatePages(readJson(ledger));
} else if (command === "collect" && repo && !reviewFile) {
  git(
    "fetch",
    "--no-tags",
    "origin",
    "refs/heads/main:refs/remotes/origin/main",
  );
  const batch = collect(readJson(ledger).reviewedThrough);
  process.stdout.write(`${JSON.stringify(batch, null, 2)}\n`);
} else if (command === "apply" && repo && reviewFile) {
  apply();
} else {
  throw new Error(
    "Usage: changelog.mjs generate | collect <platform-checkout> | apply <platform-checkout> <review.json>",
  );
}
