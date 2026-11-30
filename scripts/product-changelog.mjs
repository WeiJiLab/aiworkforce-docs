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
      `description: ${zh ? "按合入日期查看 AI Workforce 面向用户的功能、改进与修复。" : "Browse user-facing features, improvements, and fixes by the date they joined the platform’s main branch."}`,
      "translation:",
      "  source: en",
      "  status: complete",
      `  sourceVersion: "${version}"`,
      ...(zh ? [`  sourceHash: "${englishHash}"`] : []),
      "---",
      "",
      zh
        ? "以下日期为平台主干合入日期。要确认自己的实例何时可用，请查看[部署更新与支持](/zh-cn/resources/releases-support/)。"
        : "Dates show when changes joined the platform’s main branch. For availability in your deployment, see [Deployment updates and support](/resources/releases-support/).",
    ];
    let lastDate;
    for (const { date, kind, en, zh: chinese, guide } of entries) {
      if (date !== lastDate) lines.push("", `## ${date}`, "");
      lastDate = date;
      const slug = guide && starlightSlug(guide);
      const link = slug
        ? ` [${zh ? "使用指南" : "Guide"}](/${prefix}${slug === "index" ? "" : `${slug}/`})`
        : "";
      lines.push(
        `- **${labels[kind][Number(zh)]}** ${markdownText(zh ? chinese : en)}${link}`,
      );
    }
    const page = `${lines.join("\n")}\n`;
    const path = new URL(`${prefix}changelog.md`, docs);
    writeFileSync(path, page);
    if (!zh) englishHash = digest(page);
  }
}
