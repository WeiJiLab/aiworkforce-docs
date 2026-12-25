---
title: "在已有看板上交付第一条 Issue"
description: "用已有交付看板推进一条 Issue，审阅代码变更和验证证据。"
prev: false
next: false
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
  sourceHash: "c47f3f3cb028b925f6c232446946700fe2a0f69fa2a1ab1d501bd12acaece986"
---

Issue 只有在团队确认范围、并且能检查结果时，才真正进入交付。本指南带你用已有看板推进一条小 Issue：先确认需求，再审阅变更，最后核对证据是否覆盖了待审版本。

## 开始之前

选一条结果容易检查的小 Issue。所在工作空间需要具备以下条件。

- 已有交付项目和看板，你有权限确认和审阅卡片。
- [代码仓库已连接](/zh-cn/integrations/code-repositories/)，相关泳道上的员工已就绪，并获得所需的仓库权限。
- 已有运行所需检查的测试环境或流水线。

如果工作空间还未就绪，请先[配置交付看板](/zh-cn/getting-started/first-software-factory/)。也可以直接[查看完整示例](/zh-cn/recipes/issue-to-pr/)。

## 1. 在交付看板上确认 Issue

打开**空间事项**，在 Issue 上选择**创建工作台草稿**。选择有就绪需求员工的项目，再提交抽屉中的信息。检查草稿范围、验收标准和可写仓库。员工要求确认时，先在卡片上答复，再开始实现。参见[空间事项](/zh-cn/user-guide/inbox-tasks/)。

## 2. 跟进实现

在主导航打开**工作台**（地址是 `/automations?tab=board-flow`），选择项目并打开已确认的卡片。查看开发泳道派发的会话，在卡片上处理提问和审批请求。

根据项目的仓库集成配置，开发泳道会记录 Pull Request 或其他代码引用。打开对应引用查看变更。

## 3. 验证变更并记录审阅决定

打开卡片中的验证结果，对照已确认的范围检查代码变更。逐项核对验收结果、受测版本和运行环境。证据应对应你正在审阅的版本，不能只证明较早的提交通过了检查。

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

阅读[从 Issue 到 PR](/zh-cn/recipes/issue-to-pr/)查看完整示例。需要持续收集工作项时，参见[跟进交付看板的首次运行](/zh-cn/getting-started/first-automation/)。
