---
title: "专家工作台示例"
description: "用数据导出权限案例，在 Security Review、Code Review 和 Test Evidence 视图中完成一次交互式审查。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-26"
  sourceHash: "a9ca1eaa3a87389f4ac9a3c83a37d176ae83a98bd430459ed1bd6e9283df3566"
---

项目团队希望成员能把工作空间里的数据导出为 CSV。请你审查这次修改，确认成员只能导出自己有权读取的数据。

## 试一试专家工作台

你可以在左侧切换 Security Review、Code Review 和 Test Evidence 三个视图，在顶部核对员工、仓库、PR 和运行记录。演练使用示例数据，你在这里的操作不会改动实际项目。

先在 Security Review 中筛选高风险发现，并把缺失证据加入员工消息草稿。切换到 Code Review 要求修改，再到 Test Evidence 对照 `RUN-401` 和 `RUN-402`，最后接受复测证据。

<iframe src="/illustrations/expert-workbench/zh-cn/" title="数据导出权限专家工作台交互演练" loading="lazy" style="width:100%;height:42rem;border:0;border-radius:14px;"></iframe>

[单独打开专家工作台演练](/illustrations/expert-workbench/zh-cn/)

## 需求与安全上下文

**ENG-124 · 把请求写成验收标准。** 把原始请求交给需求专家，请它找出需要确认的角色、资源范围和预期结果。

> 允许有导出权限的人把所在工作空间的数据下载为 CSV。

<div class="intro-review">

<details open>
<summary>查看验收标准</summary>

| 编号 | 场景                                       | 预期结果                         |
| ---- | ------------------------------------------ | -------------------------------- |
| AC-1 | 工作空间成员有导出权限，也有数据访问权限。 | CSV 只包含该成员有权读取的记录。 |
| AC-2 | 工作空间成员没有导出权限。                 | 返回 403，不提供下载文件。       |
| AC-3 | 有导出权限的成员请求另一个空间的数据。     | 返回 403，不提供下载文件。       |
| AC-4 | 授权范围内没有匹配的记录。                 | CSV 保留表头，数据行数为零。     |

</details>

</div>

需求负责人先确认这四项标准，再交给开发。Security Review 会把这些标准和工作空间授权、敏感数据日志关联起来。关于资源授权和执行凭据，参阅[安全与权限](/zh-cn/deployment/security/)。

## 架构决策与安全边界

**ADR-024 · 在生成 CSV 前检查授权。** 请在工作台展开导出 API、工作空间授权和 CSV 生成节点，查看各自的职责和依据。根据这项决策，审查 PR 时要按 AC-3 核对导出 API 是否在生成文件前检查了请求者对目标工作空间的访问权限。

## Code Review 与修改回路

**ENG-125 · PR #128。** 把变更文件和已确认的验收标准交给审查专家，请它找出缺少证据的条目，标明位置和修复建议。

<div class="intro-review">

<details open>
<summary>查看审查发现</summary>

| 审查发现                    | 证据                        | 建议动作                           |
| --------------------------- | --------------------------- | ---------------------------------- |
| AC-3 缺少资源级权限校验。   | `auth.ts:42` 只校验了角色。 | 补上对目标工作空间的访问权限校验。 |
| AC-4 缺少空结果的回归覆盖。 | `export.test.ts`            | 增加只有表头、没有数据行的用例。   |

</details>

</div>

审查人要求修改后，开发人员补上了工作空间权限检查和缺失的测试用例，再提交新版本供测试。各阶段的审阅要求见[审阅与发布](/zh-cn/software-factory/review-release/)。

## Test Evidence 与发布决定

**ENG-126 · 更新后的 PR #128 回归报告。** 把验收标准编号和待测版本交给测试专家，请它记录运行环境、预期结果和实际观察。

**初测** `RUN-401` 在 `export-r1` 上记录了 EXP-03（AC-3）失败，EXP-04（AC-4）当时尚未添加。**复测** `RUN-402` 在 `export-r2` 中记录了这两项结果，并保留初测记录供审阅者对照。

<div class="intro-review">

<details open>
<summary>对照测试用例和结果</summary>

演练在测试环境中验证了 PR #128 的 `export-r2` 版本。

| 验收项 | 实际观察                     | 结果 |
| ------ | ---------------------------- | ---- |
| AC-1   | CSV 只包含授权范围内的记录。 | 通过 |
| AC-2   | 返回 403，未提供下载文件。   | 通过 |
| AC-3   | 返回 403，未提供下载文件。   | 通过 |
| AC-4   | CSV 保留表头，数据行数为零。 | 通过 |

</details>

**这份报告可以支持哪项决定？**

<details name="export-release-decision">
<summary>根据报告批准上线</summary>

本次报告覆盖受测版本的四项验收标准。发布到生产环境前，请负责人确认本次发布范围。

</details>

<details name="export-release-decision">
<summary>接受测试证据，发布范围仍待确认</summary>

受测版本通过了四项检查。把版本和回归报告记在交付卡片上，等发布负责人确认上线范围。

</details>

</div>

你可以按[给数字员工交办任务](/zh-cn/user-guide/agent-chat/)中的步骤提交自己的任务。要继续审查或接手任务，请参阅[查看执行进度](/zh-cn/user-guide/sessions-planning/)和[人工确认](/zh-cn/user-guide/human-approval/)。
