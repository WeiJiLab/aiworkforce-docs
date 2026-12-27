---
title: "事件驱动自动化"
description: "收到平台事件、Issue、即时消息或 Webhook 请求时，自动启动已发布的任务。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "71feebfe4e271f2736de21fbec0b9c9c8fae914cfa7452e2cd51ea963d0a8b5e"
---

你可以设置触发规则，让平台在收到匹配的事件时启动已发布的自动化任务（Job）。请先从当前部署支持的平台事件、Issue、即时消息（IM）和 Webhook 中选择事件来源，再配置连接、授权并订阅所需事件。各服务的配置步骤见[集成目录](/zh-cn/integrations/overview/)。

## 何时使用事件

例如，团队可以在收到新 Issue 或指定消息时立即整理需求。若要每天定时检查一次，请参阅[触发与日程](/zh-cn/automate/triggers-schedules/)。外部系统通过 HTTP 发起请求的配置方法见[监视与 Webhook](/zh-cn/automate/watchers-webhooks/)。

## 事件重复送达时的处理<span id="让-job-可以安全地重复"></span>

同一事件可能多次送达。收集事项时，请让 Job 使用固定的来源标识来识别重复事件，并逐次查看回执，确认本次运行更新了哪些事项。发布 Job 后，请先手动运行一次，核对输出后再启用自动执行。

收集事项需要使用 Claude Code。你可以在运行回执中查看已保存的事项。直接送到工作台项目的事项会成为草稿。完成澄清后，草稿的状态会变为 `READY`。如果看板启用了标准接入编排，系统就可以自动将草稿送入开发。要求逐张审阅的团队应提前核对看板的[接入规则](/zh-cn/software-factory/intake/)。

## 事件未触发时的排查步骤<span id="如果事件一直不来"></span>

请检查 Job 和触发规则是否都已启用，再核对事件源的授权。暂停期间可以手动运行 Job，但手动运行不会恢复自动触发。如果服务提供方已撤销凭据，必须在该服务中重新授权。更换平台登录令牌无法恢复连接。
