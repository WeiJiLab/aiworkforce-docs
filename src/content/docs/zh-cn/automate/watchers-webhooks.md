---
title: "监视与 Webhook"
description: "用来自外部的 Webhook 启动 Job。当前版本没有单独的 Watcher 资源。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "875f54c03b804aeddd632913003a4f82bd10fa4717142d4f7cd75f1550d4d467"
---

外部系统可以通过 Webhook 启动已发布的自动化任务（Job）。平台没有可单独配置的 Watcher 来轮询任意系统。要让平台主动检查变化，可以设置定时规则或订阅支持的事件。详见[事件驱动自动化](/zh-cn/automate/event-driven/)。

开发者可以在 [Webhooks](/zh-cn/integrations/webhooks/) 中查阅 Webhook 的接口说明。

## 配置触发规则

创建 Job 并手动运行一次，检查结果后再从可用的触发类型中选择 Webhook。请确认调用方能访问当前部署提供的端点，并能按要求完成身份认证。只在员工清单中填写连接器名称不会注册端点。

请将 Webhook 密钥与其他集成密钥一起保管，不要写入 Skill 或聊天记录。密钥泄露后，请到签发密钥的服务中更换密钥。即使已撤销平台凭据，原服务的密钥也可能继续有效。

## Webhook 重试与重复写入<span id="把送达当成至少一次"></span>

调用方可能重发同一请求。通过 API 启动任务时，请为同一操作使用固定的标识和幂等键，让平台识别重复请求。运行中的工具可能会重复写入数据，因此重试前应先检查外部系统中已有的结果。

先在测试工作空间发布并激活 Job，再启用 Webhook 规则，然后发送第一条经过认证的事件。使用获准的小范围输入，核对事件回执及其 Run。测试通过前保持生产规则暂停。见[开发者 Webhook 契约](/zh-cn/integrations/webhooks/)。
