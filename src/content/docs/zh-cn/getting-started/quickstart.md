---
title: "在已有看板上交付第一条 Issue"
description: "用已有交付看板推进一条 Issue，审阅代码变更和验证证据。"
prev: false
next: false
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
  sourceHash: "8959d4ff3405259686006d745976226ea1ad73e7d030436ca2ceaa34ae763aff"
---

用已有的软件工厂看板完成一条 Issue 的交付审阅。完成后，卡片会关联已确认的需求、代码引用、验证证据和你的审阅决定。

## 开始之前

选一条范围小、易复现的 Issue，并确认所在工作空间具备以下条件。

- 已有交付项目和看板，你有权限确认和审阅卡片。
- [代码仓库已连接](/zh-cn/integrations/code-repositories/)，相关泳道上的员工已就绪，并获得所需的仓库权限。
- 已有运行所需检查的测试环境或流水线。

如果工作空间还未就绪，请先[配置交付看板](/zh-cn/getting-started/first-software-factory/)。也可以直接[查看完整示例](/zh-cn/recipes/issue-to-pr/)。

## 1. 在交付看板上确认 Issue

打开**空间事项**，在 Issue 上选择**创建工作台草稿**。选择有就绪需求员工的项目，再在抽屉中提交。核对草稿的范围、验收标准和可写仓库。出现需求确认请求时，在卡片上答复。见[空间事项](/zh-cn/user-guide/inbox-tasks/)。

以项目表单为例，名称留空时应显示「请输入项目名称。」这条提示。填写有效名称时，仍能正常创建项目。

## 2. 跟进实现

在主导航打开**工作台**（地址是 `/automations?tab=board-flow`），选择项目并打开已确认的卡片。查看开发泳道派发的会话，在卡片上处理提问和审批请求。

根据项目的仓库集成配置，开发泳道会记录 Pull Request 或其他代码引用。打开对应引用查看变更。

## 3. 验证变更并记录审阅决定

打开卡片中的验证结果，核对代码差异是否符合约定范围。逐项确认验收结果、受测提交或候选版本，以及实际使用的环境。以项目表单为例，分别验证名称留空和填写有效名称的提交结果。

检查失败时，附上未通过的验收项和相关证据，退回修复。修复后验证新版本，并在卡片上记录审阅决定和所依据的证据。合并和发布按项目的[审阅与发布流程](/zh-cn/software-factory/review-release/)执行。

## 试一试：这次修复可以合并吗？

<div class="intro-review">

**交付卡片 · 检查项目名称**

项目名称留空时，表单应显示「请输入项目名称。」这条提示。数字员工提交了修复，请你决定这项变更能否合并。

| 卡片上的记录 | 你看到的证据              |
| ------------ | ------------------------- |
| 待合并版本   | `b72e`                    |
| 最近一次验证 | `a19c` · 必填提示测试通过 |

**你会怎么处理这张卡片？**

<details name="intro-review-choice">
<summary>接受变更，准备合并</summary>

再看一眼版本号。通过测试的是 `a19c`，待合并的是 `b72e`。如果现在接受，卡片上就缺少能证明这次修改有效的记录。试试另一个决定。

</details>
<details name="intro-review-choice">
<summary>请数字员工验证待合并版本</summary>

员工在 `b72e` 上重跑测试，将结果附回卡片。名称留空时，表单显示了正确的提示。现在你可以对照验收标准，记录接受决定，再按团队流程合并。

</details>
</div>

## 下一步

如果卡片停止推进，参见[排查受阻的交付卡片](/zh-cn/getting-started/delivery-board-troubleshooting/)，确认下一步怎么处理。

阅读[从 Issue 到 PR](/zh-cn/recipes/issue-to-pr/)查看完整示例。需要持续收集需求时，可以先用[自动化](/zh-cn/getting-started/first-automation/)收集，再转入看板。
