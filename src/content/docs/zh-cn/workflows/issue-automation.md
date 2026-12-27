---
title: "Issue 自动化"
description: "从 GitHub Issue 或收件箱事项开始调查，并把已确认的工作送入交付。"
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "f69f41539db8c48d9dc35fe2c2e8f6a2da4adde5b6d826c6f99aed46b714ca4c"
---

你可以让数字员工在 GitHub Issue 出现时自动调查问题，并在运行记录中查看调查结果。需要团队跟进的事项可以先收进收件箱，确认后再转到交付看板。

## 它是什么

Issue 事件或导入的任务可成为收件箱事项或 Job 输入。Job 可以调查并把请求收集到收件箱，或直接送入交付看板。开发遵循目标看板的[接入规则](/zh-cn/software-factory/intake/)，包括配置要求的人工确认。

## 何时使用

例如，团队可以让员工调查新提交的缺陷报告，再决定是否开发。若看板中已经有交付草稿，可以直接从草稿继续。要跟进现有的代码变更，请参阅 [Pull Request 自动化](/zh-cn/workflows/pull-request-automation/)。

## 如何工作

```text
GitHub Issue 轮询或收件箱导入
        → Job 运行或收件箱事项
        → 交付草稿 → 需求澄清 → 泳道执行 → 验证 → Pull Request
```

| 阶段     | 现在可用                                                                       | 规划中，暂不可用                   |
| -------- | ------------------------------------------------------------------------------ | ---------------------------------- |
| 事件进入 | 用 GitHub Token 轮询 Issue 的打开、关闭、重新打开、标签和评论                  | GitHub App、仓库 Webhook、历史回填 |
| 导入     | 可以选择 GitHub 仓库或云效项目，也可以从管理员配置的 Jira 或 Linear 来源导入。 | 自助式 Linear 配置教程             |
| 分类     | 你可以在 Job 任务里要求员工标明它发现了什么                                    | 平台分类器                         |
| 重复     | 按固定的来源标识识别已收集的事项，避免重复登记                                 | 语义重复检测                       |
| 优先级   | 团队可以参考员工的建议设置优先级                                               | 优先级引擎                         |
| 分配     | Job 已经指定员工。看板使用泳道上的员工。                                       | 在团队中自动路由                   |
| 实现     | 看板按接入规则将已澄清草稿送入开发                                             | 由来源事件直接提交代码             |
| 验证     | 先检查运行，再使用看板测试和验收审阅                                           | 自动把 Issue 标为已解决            |
| 更新     | 收件箱状态、卡片证据，以及交付产生的 Pull Request                              | 轮询器写回 GitHub                  |
| 失败     | 失败、超时或被拒绝的运行；技术失败反复出现后进入死信                           | 手工重放旧事件                     |

轮询细节，包括 60 秒的最短间隔和首次同步的基线，见[事件驱动自动化](/zh-cn/automate/event-driven/)。

## 如何配置

1. 在工作空间的外部服务凭据中保存 GitHub Token。用引用该 Token 的连接导入仓库。Token 不会被复制到 Job 上。
2. 为负责调查的员工创建 Job。添加 GitHub Issue 事件和需要的条件，例如标签。新规则默认停用。
3. 要让 Job 登记请求，请选择 Claude Code 并在运行和发布前添加**收集任务 / 事项**。你可以将请求保存到**空间事项**中等待审阅，也可以指定工作台项目，直接生成交付草稿。即使没有匹配项，运行记录中也应保留一条空的收集回执。
4. 用样例预览检查匹配条件和输入 schema。再用有代表性的输入手动运行 Job，检查运行和收集回执。
5. 手动结果符合预期后，发布 Job 并启用规则。首次成功轮询会建立基线，不会回放历史。
6. 目标为收件箱时，打开事项并[创建工作台草稿](/zh-cn/user-guide/inbox-tasks/)。目标为工作台项目时，直接在目标看板上打开草稿。遵循目标看板接入规则，在草稿中核对范围、验收标准和允许写入的仓库。

Jira 和 Linear 会作为导入来源出现。它们只通过管理员已经授权的连接导入。GitHub 和云效有自己的仓库或项目选择器。各来源的接法见 [GitHub](/zh-cn/integrations/github/)、[云效 Codeup](/zh-cn/integrations/yunxiao/)、[Jira](/zh-cn/integrations/jira/) 和 [Linear](/zh-cn/integrations/linear/)。

## 一个实际的 Issue

假设受监控的仓库新增了一条带有缺陷标签的 Issue。匹配规则后，员工会调查该问题。请打开本次运行，查看调查结果，并在收集回执中核对事项的保存位置。卡片进入开发后，你可以在卡片上跟进测试，并答复需要人工确认的请求。

## 失败与恢复

如果任务没有启动，请先核对 Job 和规则的状态。暂停来源时，平台会丢弃尚未触发任务的事件。恢复后，平台会重新建立基线，跳过暂停期间的事件。若事件因输入格式错误或权限不足被拒绝，请先解决问题，再用新事件验证。平台不会无限重试已被拒绝的事件。详见[运行与恢复](/zh-cn/automate/runs-recovery/)。

## 相关指南

- [GitHub](/zh-cn/integrations/github/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
- [空间事项](/zh-cn/user-guide/inbox-tasks/)
- [从 Issue 到 Pull Request](/zh-cn/recipes/issue-to-pr/)
- [工作流概念](/zh-cn/workflows/concepts/)和[工作流应用](/zh-cn/workflows/applications/)

## 限制

目前，平台可以按来源标识识别重复事项，但无法自动识别内容相似的报告。请团队成员核对分类、优先级和负责人，确认需要开发后再将事项交给看板。
