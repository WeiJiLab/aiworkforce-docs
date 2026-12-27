---
title: "钉钉"
description: "通过 Stream 长连接或 HTTP 回调接收钉钉机器人消息，并由允许的发送者启动 Job。"
sidebar:
  label: 钉钉
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "cd4fef3ecf7d8af48a71229b8ea8d443319799d37b2782e6a382ac717e2af0d9"
---

团队成员可以在钉钉里给机器人发消息，接收主员工的文字回复。要用消息启动自动化任务（Job），请在 AI Workforce 中指定会话和允许触发任务的发送者。

## 它是什么

在钉钉开放平台创建企业内部应用，启用机器人，再把应用凭据保存到 AI Workforce。Stream 模式保持长连接，平台不需要公网回调。HTTP 模式通过公开的 HTTPS 地址接收消息。

## 何时使用

如果团队日常在钉钉里讨论工作，可以把主会话接入现有群聊。使用其他渠道的团队可以参阅[飞书与 Lark](/zh-cn/integrations/feishu/)或[企业微信](/zh-cn/integrations/wecom/)。要选择任务的启动方式，请参阅[事件驱动自动化](/zh-cn/automate/event-driven/)。

## 两边交换什么

机器人可以接收文本和富文本消息，并以文本形式发送回复和通知。群聊中请 @机器人。主会话只接受指定企业成员 ID 发来的消息，平台会将首次私聊的会话设为回复目标。

自动化任务会收到消息正文、会话 ID 和发送者 ID，不会收到应用密钥。请在触发器上单独设置允许启动任务的发送者名单。主会话中的成员 ID 不会自动加入这份名单。

## 如何连接

要用消息触发自动化任务，请在**连接消息渠道**中添加钉钉。要与主员工对话，请在主会话的**消息渠道**中绑定账号。详见[消息渠道](/zh-cn/integrations/overview/#消息渠道)。

1. 在钉钉开放平台创建企业内部应用，启用机器人并发布。不想暴露公网地址时选 Stream；要让钉钉调用你的部署时选 HTTP。
2. 在所选入口选择钉钉。
3. 填写 Client ID（也叫 AppKey）、Client Secret（也叫 AppSecret），以及你自己的企业成员 User ID。
4. 如果需要区分多条渠道，可以填写渠道名称，然后保存配置。
5. HTTP 模式要把回调路径 `/api/im/dingtalk/webhook` 配到部署可公开访问的 HTTPS 地址上，并打开钉钉要求的消息事件。
6. 先给机器人发一条私聊，让主会话有回复目标。

保存时会校验这类渠道的凭据。密钥随渠道保存，渠道列表不会把它显示出来。

## 连接之后能做什么

获准的成员可以与主员工对话。要用消息启动 Job，请为它添加 IM 触发规则，选择钉钉渠道，填写一个会话 ID，并列出最多 100 个获准的发送者 ID。每条规则只能订阅指定的会话。

Job 会使用已配置的员工和工具。若任务需要访问仓库或修改外部事项，请另外为执行员工授权。

## 权限与凭据

Client ID 和 Client Secret 来自钉钉应用凭证。成员 User ID 决定主会话接受谁。自动化的发送者配在触发器上，所以消息即使到了机器人，发送者不在名单里也不会启动 Job。

密钥泄露时，在钉钉轮换，再把渠道保存一遍。在 AI Workforce 里删除渠道，不会删除钉钉应用。

## 限制

Stream 和 HTTP 两种模式都能接收消息，均需先在钉钉发布应用。使用 HTTP 模式时，钉钉必须能通过公网 HTTPS 地址访问回调接口。仅发送通知的 Webhook 无法代替消息接收渠道。需要导入事项、连接仓库或编排工作流时，请在 AI Workforce 中单独配置。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
- [Slack](/zh-cn/integrations/slack/)
- [飞书与 Lark](/zh-cn/integrations/feishu/)
