import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { digest } from "./product-changelog.mjs";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "product-changelog-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ["scripts", "src/lib", "changelog", "platform"])
    mkdirSync(join(root, dir), { recursive: true });
  for (const file of [
    "scripts/changelog.mjs",
    "scripts/product-changelog.mjs",
    "src/lib/sidebar.mjs",
  ]) {
    copyFileSync(new URL(`../${file}`, import.meta.url), join(root, file));
  }
  const platform = join(root, "platform");
  const git = (...args) =>
    execFileSync("git", ["-C", platform, ...args], { encoding: "utf8" }).trim();
  git("init", "-q", "-b", "main");
  git("remote", "add", "origin", platform);
  const commit = (subject) => {
    git(
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.test",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "--allow-empty",
      "-qm",
      subject,
    );
    return git("rev-parse", "HEAD");
  };
  const ledgerFile = join(root, "changelog/product.json");
  writeFileSync(
    ledgerFile,
    JSON.stringify({
      reviewedThrough: digest(commit("baseline")),
      entries: [],
    }),
  );
  const cli = (command, ...args) =>
    spawnSync(
      process.execPath,
      [join(root, "scripts/changelog.mjs"), command, platform, ...args],
      { encoding: "utf8" },
    );
  return {
    commit,
    ledger: () => readFileSync(ledgerFile, "utf8"),
    collect: () => {
      const result = cli("collect");
      assert.equal(result.status, 0, result.stderr);
      return JSON.parse(result.stdout);
    },
    apply: ({ from, through }, entries) => {
      const path = join(root, "review.json");
      writeFileSync(path, JSON.stringify({ from, through, entries }));
      return cli("apply", path);
    },
  };
}

test("test_keeps_newer_merges_pending_when_applying_an_earlier_review", (t) => {
  const f = fixture(t);
  f.commit("internal maintenance");
  const review = f.collect();
  const nextCommit = f.commit("next change");
  f.collect(); // Refresh the tracking ref while the original review is pending.

  const applied = f.apply(review, []);

  assert.equal(applied.status, 0, applied.stderr);
  assert.deepEqual(
    f.collect().candidates.map((item) => item.commit),
    [nextCommit],
  );
});

test("test_rejects_stale_input_when_a_review_is_replayed", (t) => {
  const f = fixture(t);
  const commit = f.commit("a product fix");
  const review = f.collect();
  const entries = [
    {
      commit,
      kind: "fixed",
      en: "Fixed the message box.",
      zh: "修复消息输入框。",
    },
  ];
  const first = f.apply(review, entries);
  assert.equal(first.status, 0, first.stderr);
  const saved = f.ledger();

  const replayed = f.apply(review, entries);

  assert.notEqual(replayed.status, 0);
  assert.match(replayed.stderr, /checkpoint changed/);
  assert.equal(f.ledger(), saved);
});

test("test_preserves_the_checkpoint_when_a_translation_is_missing", (t) => {
  const f = fixture(t);
  const commit = f.commit("a product fix");
  const review = f.collect();
  const saved = f.ledger();

  const invalid = f.apply(review, [
    { commit, kind: "fixed", en: "Fixed the message box." },
  ]);

  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /Both languages/);
  assert.equal(f.ledger(), saved);
});
