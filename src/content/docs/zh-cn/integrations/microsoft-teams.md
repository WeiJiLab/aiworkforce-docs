---
title: "Microsoft Teams"
description: "在 Teams 中与数字员工私聊，或向指定会话发送通知。"
sidebar:
  label: Microsoft Teams
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "4bed6a07c8eb26e661fa126dd5e9c1456d5ccdad692abfcbd5cefefd16f4633f"
---

AI Workforce 可以通过 Microsoft Teams 发送通知，也支持一名获准的用户通过应用机器人与数字员工私聊。

## 它是什么

你可以在 Azure Bot 中注册机器人并启用 Microsoft Teams 渠道。保存配置时，AI Workforce 会校验应用凭据，并在第一次私聊时获取回复地址。要向固定会话发送通知，请保存 Teams 工作流中接收 Webhook 请求的 HTTPS 地址。

## 何时使用

如果你希望直接从 Teams 向数字员工交办任务，可以配置应用机器人。团队也可以用工作流模式接收通知。需要处理频道消息或「频道已创建」事件时，请查看 [Slack](/zh-cn/integrations/slack/)。

## 两边交换什么

获准用户发给机器人的私聊消息可以进入主会话，也可以触发 Job。Job 会收到消息正文、会话 ID 和发送者 ID。工作流模式只能向 Webhook 地址对应的会话发送通知，无法接收消息或触发任务。

## 如何连接

要让消息触发自动化任务，请在**连接消息渠道**中添加 Teams。要与主员工对话，请在主会话的**消息渠道**中绑定账号。详见[消息渠道](/zh-cn/integrations/overview/#消息渠道)。

### 应用机器人

1. 创建 Azure Bot，启用 Microsoft Teams 渠道，并把机器人作为个人应用安装到 Teams。
2. 在所选入口选择 Microsoft Teams，再选择应用机器人。
3. 填写 Microsoft App ID、应用注册中的客户端密码和允许私聊的 Teams 用户。建议使用该用户的 Microsoft Entra 对象 ID。只有 Teams 消息中包含 UPN 或邮箱时，才能用相应字段识别用户。
4. 单租户应用填写 Entra 目录 ID。多租户应用把租户留空。
5. 确认已填写**允许的 Teams 用户**，再保存。应用机器人表单要求填写该字段，并会检查 Microsoft 凭据。
6. 在部署的公网 HTTPS 域名下开放 `/api/im/teams/webhook`，将完整地址配置为机器人的回调地址。请获准的用户发送一条私聊消息，让平台记录回复地址。

### 工作流通知

1. 在目标会话里创建接收 Webhook 请求的 Teams 工作流，并复制它的 HTTPS 地址。
2. 选择工作流模式。填写连接标识，并粘贴该地址。
3. 填写必填的投递目标，确认它与创建 Webhook 的会话一致。

## 连接之后能做什么

被允许的用户可以在这条私聊里继续主会话。Job 触发可以指定这个机器人渠道、一个会话 ID，以及允许启动运行的发送者 ID。消息正文是不可信输入。它不会扩大员工的授权。

工作流模式只向指定会话发送通知，无法接收回复或启动 Job。

## 权限与凭据

请用 Azure Bot 的应用 ID 和客户端密码配置渠道。单租户应用需要填写租户 ID，才能限定允许访问的租户。机器人只接受指定用户的私聊。密钥保存在渠道配置中，在 Azure 更换密钥后，请同步更新这里的值。删除渠道不会删除 Azure Bot。

## 限制

机器人需要公网 HTTPS 回调地址，并且只能接收指定用户的私聊。已有渠道如果缺少允许的用户，请补填后再测试。当前集成不支持群聊、订阅整个团队或频道创建事件，也不提供事项导入、代码托管、会议转写或交付看板。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
- [Slack](/zh-cn/integrations/slack/)
- [监视与 Webhook](/zh-cn/automate/watchers-webhooks/)
