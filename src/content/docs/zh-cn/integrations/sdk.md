---
title: "SDK"
description: "根据目标部署的 OpenAPI 定义构建 HTTP 客户端，检查认证、重试和运行结果。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-18"
  sourceHash: "e97e97239315717c32c0b2bbc7cf0b49b923ebc35c77dac49edba3c16f4b9eed"
---

平台目前没有面向公开 API 的通用 Python 或 TypeScript SDK。请根据目标部署的接口定义生成客户端，以免误装同名的 `aiworkforce` 包或仅供平台内部使用的运行时依赖。

## 构建你需要的客户端

1. 从你实际运行的后端获取 `/openapi.json`。见 [OpenAPI 参考](/zh-cn/integrations/openapi/)。
2. 只选择应用会调用的操作。从登录或 Personal Automation Token、Job 调用和运行状态开始。可用示例在 [REST API](/zh-cn/developer/api-reference/)。
3. 传入接口要求的 Bearer 令牌，并同时检查业务响应体 `{ "code": 0, "message": "ok", "data": ... }` 和 HTTP 状态码。
4. 重试同一请求时，请复用原来的幂等键。轮询任务状态时，可以记录运行 ID 和结果，请勿记录密钥或完整的敏感输入。
5. 发布前，请对照目标部署的 Schema 核对生成的代码。

请将令牌保存在应用已有的密钥库中。如果令牌过期、被撤销或不再允许调用某个 Job，平台就会拒绝后续请求。

## 客户端的接口范围<span id="不要生成什么"></span>

生成客户端前，请逐一核对所需路由。管理接口和机器调用使用不同的凭据。要配对或管理执行设备，请使用 [CLI](/zh-cn/integrations/cli/)。接口选择见[接口对照](/zh-cn/developer/cli-sdk/)。
