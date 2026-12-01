import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { orderedIds, plannedIds, starlightSlug } from "../src/lib/sidebar.mjs";

export const ledger = new URL("../changelog/product.json", import.meta.url);
export const digest = (text) => createHash("sha256").update(text).digest("hex");
export const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const guides = new Set(orderedIds.filter((id) => !plannedIds.includes(id)));
const labels = {
  added: ["Added", "新增"],
  improved: ["Improved", "改进"],
  fixed: ["Fixed", "修复"],
};

export function validate({ reviewedThrough, entries }) {
  if (!/^[a-f0-9]{64}$/.test(reviewedThrough) || !Array.isArray(entries)) {
    throw new Error(
      "Expected a review checkpoint and a list of product updates",
    );
  }
  for (const { date, kind, en, zh, guide } of entries) {
    const day = new Date(`${date}T00:00:00Z`);
    if (
      !Number.isFinite(day.getTime()) ||
      day.toISOString().slice(0, 10) !== date
    ) {
      throw new Error(`Invalid product change date: ${date}`);
    }
    if (!Object.hasOwn(labels, kind))
      throw new Error(`Unknown change kind: ${kind}`);
    for (const text of [en, zh]) {
      if (typeof text !== "string" || !text.trim() || /[\r\n]/.test(text)) {
        throw new Error(`Both languages need a one-line summary for ${date}`);
      }
    }
    if (guide !== undefined && (!guides.has(guide) || guide === "changelog")) {
      throw new Error(`Unknown public guide: ${guide}`);
    }
  }
}

function markdownText(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/[\\`*_\[\]~|]/g, "\\$&");
}

// A week starts on Monday. Keep its two parts in their own monthly editions.
function mondayOfWeek({ date }) {
  const monday = new Date(date);
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}

function weeklySections(entries, zh) {
  const locale = zh ? "zh-CN" : "en-US";
  const monthTitle = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  const firstDayLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const lines = [];
  for (const [month, monthlyEntries] of Map.groupBy(entries, ({ date }) =>
    date.slice(0, 7),
  )) {
    const firstOfMonth = new Date(`${month}-01`);
    const lastOfMonth = new Date(firstOfMonth);
    lastOfMonth.setUTCMonth(lastOfMonth.getUTCMonth() + 1, 0);
    lines.push("", `## ${monthTitle.format(firstOfMonth)}`);
    for (const [monday, changes] of Map.groupBy(monthlyEntries, mondayOfWeek)) {
      const start = new Date(monday);
      const sunday = new Date(start);
      sunday.setUTCDate(start.getUTCDate() + 6);
      const first = new Date(Math.max(start, firstOfMonth));
      const last = Math.min(sunday, lastOfMonth);
      let heading = firstDayLabel.format(first);
      if (last > first.getTime())
        heading += `–${new Date(last).getUTCDate()}${zh ? "日" : ""}`;
      lines.push("", `### ${heading}`, "");
      for (const { kind, en, zh: chinese, guide } of changes) {
        const slug = guide && starlightSlug(guide);
        const link = slug
          ? ` [${zh ? "使用指南" : "Guide"}](/${zh ? "zh-cn/" : ""}${slug === "index" ? "" : `${slug}/`})`
          : "";
        lines.push(
          `- **${labels[kind][Number(zh)]}** ${markdownText(zh ? chinese : en)}${link}`,
        );
      }
    }
  }
  return lines;
}

export function generatePages(data) {
  validate(data);
  const entries = data.entries.toSorted((a, b) => b.date.localeCompare(a.date));
  const version = entries[0]?.date ?? "initial";
  const docs = new URL("../src/content/docs/", import.meta.url);
  let englishHash;
  for (const zh of [false, true]) {
    const prefix = zh ? "zh-cn/" : "";
    const lines = [
      "---",
      `title: ${zh ? "产品更新日志" : "Product changelog"}`,
      `description: ${zh ? "按周查看 AI Workforce 的新功能、改进和修复。" : "Explore weekly highlights of new AI Workforce features, improvements, and fixes."}`,
      "translation:",
      "  source: en",
      "  status: complete",
      `  sourceVersion: "${version}"`,
      ...(zh ? [`  sourceHash: "${englishHash}"`] : []),
      "---",
      "",
      zh
        ? "每周精选当周合入平台主干的产品变化，按月归档。要确认自己的实例何时可用，请查看[部署更新与支持](/zh-cn/resources/releases-support/)。"
        : "Weekly highlights cover changes merged into the platform’s main branch, grouped by month. For availability in your deployment, see [Deployment updates and support](/resources/releases-support/).",
    ];
    lines.push(...weeklySections(entries, zh));
    const page = `${lines.join("\n")}\n`;
    const path = new URL(`${prefix}changelog.md`, docs);
    writeFileSync(path, page);
    if (!zh) englishHash = digest(page);
  }
}
