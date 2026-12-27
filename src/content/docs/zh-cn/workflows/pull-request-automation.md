---
title: "Pull Request 自动化"
description: "用 GitHub Pull Request 事件启动调查，在交付看板上跟进审阅、测试和合并。"
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "312fac3a57b99ea7a7c2eddfe7524df73327fb6a80f4fcfb9c3f9d58b5d94f5c"
---

平台会使用 GitHub Token 定期检查 Pull Request 活动。与 [Issue 自动化](/zh-cn/workflows/issue-automation/) 一样，匹配触发规则后，平台会启动自动化任务（Job），由指定员工调查变更。触发规则不会自动批准、合并或发布代码。

## 它是什么

你可以在 Job 中指定仓库来源和 Pull Request 的筛选条件。平台发现匹配的 Pull Request 后，会启动一次运行，让数字员工调查变更。需要继续测试和合并时，请在交付看板上按项目的发布流程处理。

## 何时使用

例如，你可以在 Pull Request 转为可审阅状态或有人发表评论时请员工检查变更。要继续跟进测试和发布，请在[看板工作台](/zh-cn/workflows/kanban-workbench/)中打开对应的交付卡片。如果调查从一条 Issue 开始，可以使用 Issue 自动化。

## 如何工作

```text
Pull Request 观察 → 规则匹配 → 一次运行 → 员工会话
        → 人阅读结果
        → 只有这项变更已经在看板上时，才进入发布泳道
```

已支持的观察包括：PR 打开、head SHA 变化、转为可审阅、关闭、合并、重新打开、标签、会话评论、Review 提交或撤销，以及代码行评论。条件可以包括目标分支、草稿状态、Review 状态、标签或评论文本。同一条规则上的多个条件按 OR 匹配。

轮询比较当前打开的 Pull Request 列表。在两次轮询之间打开又关闭的 PR 可能观察不到。Review 扫描最近 7 天更新过的 PR。PENDING review 不触发。作者为 Bot 时不触发。本版本没有 `Checks completed`，也没有 Review 讨论串已解决事件。

## 如何配置

1. 按 [GitHub](/zh-cn/integrations/github/) 中的方式，用工作空间的 GitHub Token 连接仓库。
2. 为 Job 选择 Pull Request 事件，设置与任务相关的筛选条件。先保持规则停用，等手动运行的结果符合预期后再启用。
3. 用样例预览。预览不创建运行，也不向 GitHub 发帖。
4. 发布并启用后，打开运行记录，检查状态、会话和输入。输入中包含事件字段，不包含 Token。审阅代码前，请核对实际检出的提交编号是否与事件中的编号一致。
5. 如果员工需要评论或推送，权限来自员工自己的仓库授权。轮询 Token 的读取权限不会授予写权限。

## 一次实际的审阅

例如，有人将一个 Pull Request 标为可审阅后，Job 会把仓库、PR 编号、分支和草稿状态交给指定员工。员工会在授权范围内检查变更，并将发现写入会话。打开运行记录后，你可以对照代码差异核实这些发现，再决定是否采纳。要在 GitHub 上留下正式评审记录，员工必须使用自己的授权提交 Review。合并请求请在发布泳道中处理。

## 相关指南

- [GitHub](/zh-cn/integrations/github/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
- [审阅与发布](/zh-cn/software-factory/review-release/)
- [工作流概念](/zh-cn/workflows/concepts/)

## 限制

目前需要逐条配置审阅规则，平台没有一键审阅所有 Pull Request 的模板，也不支持 check suite 触发或通过这个 Job 自动合并。分支事件无法可靠识别推送者。如果 Job 会向受监控的分支推送代码，它就可能再次触发自己。建议把输出提交到独立的分支。
