---
title: "工作流应用"
description: "了解 AI Workforce 如何在同一平台上组合数字员工、交付工作流和企业运行控制。"
last_verified: "2026-11-18"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-18"
  sourceHash: "27dd9dbd9adbf8e0929bb9b1491080c19defd2bdf372bea024fe8380cb81eb48"
---

你可以用同一套工作流处理 Issue、开发功能和跟进发布。例如，收到一条缺陷报告后，自动化任务可以先把它保存到收件箱。团队确认修改范围后，软件工厂会按看板上的分工把任务交给数字员工或代码执行器。平台提供会话、工具和执行环境，检查访问权限，并保留运行记录和产物供团队审阅。

## 共用的路径

<figure class="application-route not-content" aria-label="从外部 Issue 到发布决定">
  <div class="application-flow">
    <div class="route-stage intake-stage"><img src="/illustrations/application-intake.svg" width="240" height="86" alt="" />Issue 自动化</div>
    <span class="step">外部 Issue<small>进入收件箱</small></span>
    <span class="step">人工确认<small>生成交付卡片</small></span>
    <div class="route-stage factory-stage"><img src="/illustrations/application-delivery.svg" width="240" height="86" alt="" />软件工厂</div>
    <span class="step">员工执行</span>
    <span class="step">测试验证</span>
    <span class="step decision">发布决定<small>人审阅证据与 PR</small></span>
    <span class="retry">失败退回修正</span>
  </div>
  <figcaption><strong>看板工作台</strong>中可以按泳道跟踪这张卡片，查看运行记录和交付证据。</figcaption>
</figure>

## 选择一个应用

### 推进软件交付

- [把外部 Issue 转成交付卡片](/zh-cn/workflows/issue-automation/)。Issue 自动化将事项收进收件箱，你确认范围后再转为交付卡片。
- [交付一张已确认的卡片](/zh-cn/software-factory/overview/)。软件工厂按泳道分派员工执行和测试，由你审阅证据并决定是否发布。
- [查看卡片进度并推进下一步](/zh-cn/workflows/kanban-workbench/)。在看板工作台查看卡片所在的泳道和运行记录，验证通过后推进，失败时退回修正。

### 响应事件或定期运行

- [让员工跟进 PR 评审或评论](/zh-cn/workflows/pull-request-automation/)。如果 GitHub PR 事件匹配触发规则，Job 就会让员工调查变更。审阅人可以根据调查结果决定是否合并。
- [安排定期调研或响应告警](/zh-cn/workflows/research-monitoring/)。用定时 Job 生成可审阅的报告，或用 Sentry、PagerDuty 告警启动调查。

### 定义团队自己的流程

- [组合自定义工作流](/zh-cn/workflows/custom-workflows/)。用 Job 运行独立任务，用泳道编排推进卡片，或用技能工作流复用一组步骤。

## 始终共用的概念

- **工作流。** 你可以用泳道规则、编排或技能规定任务的执行步骤。
- **自动化。** 平台根据 Job 或编排的触发规则启动任务。
- **智能体。** 数字员工可以执行指定步骤。看板也支持使用允许列表中的代码执行器。
- **任务与运行。** 你可以从收件箱事项或卡片找到对应的执行记录。
- **环境与证据。** 查看会话、代码差异、测试结果和审阅决定时，请核对任务使用的运行时和仓库授权。
- **确认。** 团队成员可以确认草稿、回答卡片上的问题、接管任务或批准发布。

看板通过[分派](/zh-cn/software-factory/dispatch/)把就绪卡片交给泳道员工，再按[编排](/zh-cn/software-factory/orchestration/)规则推进卡片和批次。

## 相关指南

- [集成目录](/zh-cn/integrations/overview/)
- [工作流概念](/zh-cn/workflows/concepts/)
- [数字员工](/zh-cn/user-guide/ai-employees/)
- [你的第一个软件工厂工作流](/zh-cn/getting-started/first-software-factory/)
- [从 Issue 到 Pull Request](/zh-cn/recipes/issue-to-pr/)
