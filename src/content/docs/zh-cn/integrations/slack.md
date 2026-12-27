---
title: "Slack"
description: "通过 Socket Mode 或 Events API 接收 Slack 消息，或向一个频道发送通知。"
sidebar:
  label: Slack
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "29ba0d553092744684c20a9ba76a89f8147f5aae0d0f1d82ef62cb4f050d86d7"
---

你可以通过 Slack 与主员工对话，用消息启动自动化任务（Job），或将通知发送到指定频道。

## 它是什么

你创建一个 Slack 应用，安装到工作空间，再填入 AI Workforce 要求的 Token。Socket Mode 保持长连接，并识别工作空间。Events API 在公开的 HTTPS 回调上接收事件，并用 Signing Secret 校验来源。Webhook 模式保存一条 incoming webhook 地址，向该地址对应的频道发通知。

## 何时使用

要接收消息，请先确认部署是否有可供 Slack 访问的公网 HTTPS 地址。如果无法提供公开回调，可以使用 Socket Mode 建立长连接。有公开回调时也可以使用 Events API。若只需向固定频道发送通知，配置 Incoming Webhook 即可。其他渠道的设置方法见[钉钉](/zh-cn/integrations/dingtalk/)和 [Microsoft Teams](/zh-cn/integrations/microsoft-teams/)。

## 两边交换什么

入站模式可以把消息事件送到主会话，也可以送到自动化。Job 输入包含供应商、渠道、事件 ID、会话 ID、发送者 ID 和正文。应用订阅了频道创建时，Slack 还可以发出 channel-created 事件。Webhook 模式只向外发通知，不接收消息，因此不能当作自动化的事件来源。

通过 Socket Mode 绑定主会话时，填写的成员 ID 用于限定发送者。保存后给机器人发一条私聊，让会话获得回复目标。Events API 表单使用工作空间 ID、Bot Token 和签名密钥。

## 如何连接

请在**连接消息渠道**中添加供自动化使用的 Slack 连接。要同步主会话消息，请从主会话打开**消息渠道**并保存绑定。详见[消息渠道](/zh-cn/integrations/overview/#消息渠道)。

1. 在 Slack API 控制台创建应用，并安装到工作空间。
2. 在所选入口选择 Slack。
3. 选择模式，填写该模式的凭据。

| 模式        | 要填写的内容                                                                                               | Slack 端的配置                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Socket Mode | Bot User OAuth Token（`xoxb-`）、带 `connections:write` 的应用级 Token（`xapp-`），以及你的成员 ID（`U…`） | 打开 Socket Mode 和 App Home 的消息页，并完成下面的事件订阅         |
| Events API  | 工作空间 ID（`T…`）、Bot User OAuth Token、Signing Secret                                                  | 把公开 HTTPS 回调指到 `/api/im/slack/webhook`，并把应用加入目标频道 |
| Webhook     | 连接标识，以及 incoming webhook 地址                                                                       | 确认 Webhook 地址已绑定到目标频道                                   |

Socket Mode 要订阅 `message.im`、`message.channels`、`message.groups` 和 `app_mention`。授权 `chat:write`、`im:history`、`channels:history`、`groups:history` 和 `app_mentions:read`。新频道也要启动 Job 时，再加上 `channel_created` 和 `channels:read`。改完权限后重新安装应用。保存 Socket Mode 连接时会校验凭据并记下工作空间。

使用 Events API 时，请授予消息读取权限和 `chat:write` 权限。若要在创建频道时触发任务，请订阅 `channel_created`。

Webhook 模式要求目标 ID 和该地址背后的频道一致。另外两种模式可以从第一条入站消息得知回复目标，也可以事先填写用户或频道 ID。

## 连接之后能做什么

获准的 Slack 成员可以与主员工对话。要让消息启动 Job，请在触发规则中选择支持接收消息的渠道，指定一个会话 ID，并列出最多 100 个获准的发送者 ID。只有规则单独订阅「频道已创建」事件时，才可以将会话设为 `*`。

Job 会使用已配置的员工和工具。访问代码或事项前，请先为执行员工授予相应权限。

## 权限与凭据

请在渠道中保存 Bot Token、应用级 Token 和用于校验 Events API 投递的 Signing Secret，避免把密钥写进 Skill 或聊天。修改 Slack 权限范围后，请重新安装应用以接收新事件。删除 AI Workforce 中的渠道后，Slack 应用和 Token 仍然有效。如需卸载应用或撤销 Token，请在 Slack 中操作。

## 限制

Incoming Webhook 只能发送通知，无法接收消息或启动任务。要在 Socket Mode 和 Events API 之间切换，请按目标模式重新创建连接。Slack 渠道只传递消息，执行任务、同步事项或访问仓库需要在 AI Workforce 中另行配置。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
- [钉钉](/zh-cn/integrations/dingtalk/)
- [Microsoft Teams](/zh-cn/integrations/microsoft-teams/)
