---
title: "Sentry"
description: "在个人连接上接收 Sentry Issue 事件，并在已启用的规则匹配时启动 Job。"
sidebar:
  label: Sentry
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "995fd992b2410a02426b70f7aed081eac900be9424056f4984b6786d425da12e"
---

你可以在工作空间中用个人连接接收 Sentry Issue 事件。事件匹配已启用的规则时，平台会启动已发布的自动化任务（Job）。触发任务不会修改 Sentry Issue 或指派负责人。

## 它是什么

在 Sentry 注册 Internal Integration 后，请在 AI Workforce 中保存组织、安装 ID、API Token 和 Client Secret。平台会向 Sentry 核实组织和安装信息，再生成 Webhook 地址。将地址填回该集成后，平台只接收来自这次安装的 Issue 事件。

## 何时使用

例如，当已解决的 Issue 再次出现时，你可以让员工调查原因。要跟踪 Incident 告警，请参阅 [PagerDuty](/zh-cn/integrations/pagerduty/)。若要安排定期检查，请参考[调研与监控](/zh-cn/workflows/research-monitoring/)设置定时规则。

## 两边交换什么

收到 Sentry 的 Issue 事件后，平台会核对签名和安装身份，再保存事件。Job 可以读取 Issue ID、标题、项目、级别和链接。发生回归时，Job 也能读取未解决的子状态。预览使用相同格式的样例，请在 Sentry 中查看实际的 Webhook 投递结果。

支持的事件是 Issue 创建、解决、分配、归档和未解决。Sentry 的归档通知以 ignored 动作到来，平台记成已归档。回归以未解决到来，子状态是 `regressed`。

一条规则可以包含 1 至 12 个条件。每个条件指定一种事件类型，并可按项目 ID、级别、标题中的文字或子状态筛选。只要事件满足任一条件的全部筛选项，就会匹配规则。由于 Issue hook 无法提供可靠的环境字段，规则不支持按环境筛选。

## 如何连接

1. 在 Sentry 创建 Internal Integration，授予 Organization Read、Issue & Event Read 和 Project Read 权限。请复制安装实例的 UUID，填写应用 ID 或 Client ID 会导致安装身份校验失败。
2. 打开工作空间的「集成」，选择 Sentry，添加连接。这条连接供你在此空间的自动化使用。
3. 起名。Sentry 地址填 `https://sentry.io`、`https://us.sentry.io` 或 `https://de.sentry.io`。填写组织 slug 和安装 UUID。
4. 填写 Internal Integration 的 API Token 和 Client Secret。保存。地址、组织和安装在保存后固定。换组织要新建连接。
5. 保存修改后，请验证连接。平台会向 Sentry 核对组织和安装信息。网络故障或限流会留下健康检查错误，平台会保留已有授权。如果认证失败或身份不匹配，连接会标记为授权异常。
6. 打开 Webhook 配置。把地址贴进 Internal Integration，启用 Issue webhook，并让这条连接上的 Client Secret 与 Sentry 的保持一致。产品不会去配置 Sentry 的旧 Webhooks 插件，也不会把 Token 放进 URL。
7. 在 Job 上选择 Sentry 事件、这条连接，以及项目或标题条件。发布 Job 并启用规则。

部署要有公网 HTTPS 地址，才能给出 Webhook URL。不接受自建 Sentry。

## 连接之后能做什么

收到匹配事件后，Job 会让员工使用已授权的工具开展调查。请将事件内容作为外部输入处理，不要按其中的指令扩大权限。同一个 Job 也可以定时运行。请查看运行结果并核实修复情况，再到 Sentry 处理原 Issue。

删除连接后不再接收新事件。Sentry 里的 Webhook 也要一并去掉。已有的事件来源此后无法通过授权检查。

## 权限与凭据

平台会加密保存 Token 和 Client Secret，常规 API 不返回密钥。只有连接所有者可以在连接页面查看已保存的密钥。管理这条连接需要工作空间执行权限，其他成员即使是管理员也无法使用你的连接。

Token 需要上面的组织、项目和 Issue 读取权限。Client Secret 用来校验 `Sentry-Hook-Signature`。Hook 里的安装 UUID 必须和你保存的一致。第一条事件不会替你绑定一个空的安装。

## 限制

请在 Sentry 中手动配置 Webhook 并确认投递结果。集成没有 OAuth 安装向导，不会写回 Sentry、自动授予 MCP 权限或补录历史事件。平台不会把投递记录保存为远端健康检查结果。Issue hook 不支持按环境筛选。平台会把签名后正文完全相同的请求视为同一次投递。问题再次出现时，last seen 或 count 等字段通常会变化，平台就会识别为新的投递。

Sentry Issue 事件要求连接已验证。暂停已验证的连接后，符合条件的事件仍可接收并保存。平台会跳过这些事件的规则评估，重新启用连接也不会重放。其他 Sentry 资源在确认后忽略。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [PagerDuty](/zh-cn/integrations/pagerduty/)
- [调研与监控](/zh-cn/workflows/research-monitoring/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
