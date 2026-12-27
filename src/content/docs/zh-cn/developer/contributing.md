---
title: "参与文档贡献"
description: "在本地运行文档站，提交准确、双语、便于审核的改动。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "f4c977555dca130bfd2c7105c9a3ea21194f2d44f3e1efb9803b1c48959acc44"
---

如果操作步骤不清楚、文档与产品行为不符，或某项功能缺少示例，你可以提交文档修改。请先通过产品或当前源码核实实际行为，再写明前提和限制，让读者能复现结果。

## 本地运行

公开文档源码维护在 `aiworkforce-docs`。本地开发时，使用 `package.json` 支持的 Node 版本，并按锁文件安装依赖。

```bash
cd aiworkforce-docs
npm ci
npm run dev
```

在仓库根目录或当前工作树根目录执行这些命令。

打开 Astro 输出的本地地址。英文首页位于 `/`，简体中文首页位于 `/zh-cn/`。检查生产环境搜索与生成资源时，先构建再预览静态输出：

```bash
npm run build
npm run preview
```

搜索索引在生产构建时生成。

## 编写与翻译

在 `src/content/docs/` 中创建 Markdown 或 MDX 页面。对应中文页面位于 `src/content/docs/zh-cn/` 下，保持相同的相对路径。路由标识和技术术语需要对应。英文作为源语言，中文可以自然表达，但不能改变技术含义。

参考 `templates/` 中的模板，提供标题、描述和翻译元数据。先说明结果与前置条件，再解释步骤、预期结果、常见问题和相关页面。Starlight 会渲染页面标题，正文不要重复一级标题。

标记为 `complete` 的中文页面必须记录 `sourceHash`，值为对应英文完整源文件的 SHA-256。英文文件更新后，先审阅中文翻译，再更新哈希。使用 `shasum -a 256 src/content/docs/path/to/page.md` 计算，并将结果作为带引号的字符串写入中文 Frontmatter。不能未经审阅就刷新哈希。

如果尚未完成审阅，将中文页面状态设为 `needs-review`，页面可以带翻译提示发布。缺少中文页面不会阻止英文页面发布；译文就绪前，Starlight 使用语言回退内容。

文档链接使用站内绝对路径。有中文译文时，中文页面应链接中文路由。示例不包含凭据、客户数据、私有原始资料或本地机器路径。提案应明确写成提案，不能描述为已有产品能力。

## 验证改动

提交 Pull Request 前运行项目检查：

```bash
npm run format
npm run format:check
npm run check
npm run build
npm run check:links
```

请检查两种语言的路由、导航、窄屏布局和代码示例。构建通过后，请在产品中按教程操作一遍，核对每一步的结果。如果产品行为有变化，请一并复核译文和翻译状态。

## 提交审核

每次提交尽量围绕一个问题，说明读者在哪一步遇到困难、你做了哪些修改，以及如何验证结果。必要时可以关联相应的产品变更。审阅时，请核对技术细节、术语和译文，并确认所有内容都可以公开。

提交面向 `main` 的 Pull Request。GitHub Actions 会验证变更，并将构建后的网站作为制品上传。推送到 `main` 并通过验证后，工作流会把 `dist/` 发布到 GitHub Pages。发布站点为 [AI Workforce Docs](https://docs.aiworkforce.run/)。

## 相关文档

- [平台架构](/zh-cn/developer/architecture/)
- [术语表](/zh-cn/concepts/glossary/)
