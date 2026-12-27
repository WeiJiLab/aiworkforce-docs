---
title: "PagerDuty"
description: "在个人连接上接收 PagerDuty 事件，并在已启用的规则匹配时启动 Job。"
sidebar:
  label: PagerDuty
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "f4574246effc2d5e08231573bf77239021b31f6002ebde7d88c7a4694fd06278"
---

PagerDuty 是接收 Incident 事件的监控连接。连接属于你本人，并且只在一个工作空间里。事件匹配已启用的规则时，可以运行一个已发布的 Job。这条连接不会在 PagerDuty 里确认、解决或重新指派 Incident。

## 它是什么

你保存美国或欧洲区域的 PagerDuty API Token。Token 验证通过后，AI Workforce 可以登记一条账号 Webhook，把 Incident 事件送回这个部署。PagerDuty 返回的签名密钥加密保存，不会返回给浏览器。

## 何时使用

例如，Incident 升级时，可以让员工调查受影响的服务。若要跟踪 Issue 的状态变化，请参阅 [Sentry](/zh-cn/integrations/sentry/)。定期调查的设置方法见[调研与监控](/zh-cn/workflows/research-monitoring/)。

## 两边交换什么

平台收到 PagerDuty 发送的 Incident 事件后，会先验证签名，再把 Incident ID、标题、服务、紧急程度、状态和链接整理成 Job 可读取的格式。预览使用相同格式的样例。要确认实际投递成功，请查看平台收到的事件记录。

你可以订阅 Incident 的触发、确认、解决和升级事件。每条规则可以设置 1 至 12 个条件。每个条件指定一种事件类型，并可按服务 ID、紧急程度或标题中的文字筛选。只要事件满足任一条件的全部筛选项，就会匹配规则。

## 如何连接

1. 请创建可读取服务和 Incident 的 PagerDuty API Token。要用它创建订阅，必须授予 webhook subscriptions 的读写权限。
2. 打开工作空间的「集成」，选择 PagerDuty，为你在此空间的自动化添加连接。
3. 起名，并选择美国或欧洲区域。API 地址是该区域的官方地址：`https://api.pagerduty.com` 或 `https://api.eu.pagerduty.com`。区域和地址在第一次保存后固定。
4. 填写 API Token 并保存。希望由订阅步骤生成签名密钥时，把签名密钥留空。
5. 请先保存修改再验证连接。认证失败时，平台会标记授权异常。若 PagerDuty 暂时不可用，平台会记录健康检查错误并保留已有授权。
6. 配置事件订阅。产品会为触发、确认、解决和升级创建或修复账号 Webhook，目标是这个部署的公网 HTTPS 地址。已有的健康订阅会保留签名密钥。缺失或对不上的订阅会被替换。如果 PagerDuty 不显示旧密钥，会删掉这个回调上匹配的孤立订阅，再创建新的。
7. 在 Job 上选择 PagerDuty 事件、这条连接，以及服务或紧急程度条件。发布 Job 并启用规则。

登记订阅之前，部署需要公网 HTTPS 地址。

## 连接之后能做什么

事件匹配规则后，Job 会启动。数字员工只能使用已经获得授权的工具。请先在运行记录中查看调查结果，再到 PagerDuty 核对 Incident 的当前状态，决定是否需要人工处理。

若已保存订阅编号却收不到新事件，请重新配置订阅。删除连接时，平台会先移除该连接在 PagerDuty 创建的订阅。只有远端订阅删除成功后，平台才会删除本地连接，方便你在失败后重试。

## 权限与凭据

平台会加密保存 Token，API 不返回密钥明文。订阅锁定 Token 之前，只有连接所有者可以在连接中查看它。使用连接需要工作空间执行权限。即使是工作空间管理员也无法使用其他人创建的连接。

订阅存在之后，不能在这条连接上更换 API Token。请新建连接，再把规则指过去。这样可以避免 Webhook 绑到另一个 PagerDuty 账号。签名密钥可以轮换，并立即生效。

## 限制

PagerDuty 使用手动配置的连接，处理原生 Incident 事件。暂停已验证的连接后，符合条件的事件仍可接收并保存。平台会跳过这些事件的规则评估，重新启用连接也不会重放。集成只读取新事件，不会写回 Incident、授予 MCP 权限或回填历史。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [Sentry](/zh-cn/integrations/sentry/)
- [调研与监控](/zh-cn/workflows/research-monitoring/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
