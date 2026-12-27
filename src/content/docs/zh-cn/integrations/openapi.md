---
title: "OpenAPI 参考"
description: "从目标部署获取 OpenAPI 定义，生成客户端并核对响应格式。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "86e99af3197f8a3736a870b17c29745e672589f3cde86dd87503aa8d61daf895"
---

FastAPI 在后端的 `/openapi.json` 提供生成的路由 schema。默认平台网关不会将该路径转发给后端。请通过运维允许的连接，从后端获取 schema。

## 使用你将要调用的 schema

请使用目标部署的 schema。本地后端监听 `http://localhost:8080` 时，可获取 `http://localhost:8080/openapi.json`。托管部署请联系其运维人员获取 schema。

建议只为应用需要的操作生成代码。你可以在平台文档中核对登录、查询工作空间、调用自动化任务以及查询、审计和取消运行的接口约定。若某个路由只出现在 Schema 中，请在接入前向维护者确认请求、响应和权限要求。

## 谨慎生成

部分路由在 Schema 中缺少详细的响应模型。生成客户端时，请按 [REST API 响应契约](/zh-cn/developer/api-reference/) 补充响应类型，并同时检查 HTTP 状态和响应体。业务成功时，响应体为 `{ "code": 0, "message": "ok", "data": ... }`。认证失败返回 401，权限不足可能返回 403，请求校验失败通常返回 422，已映射的状态冲突返回 409。遇到限流时，请按 429 响应中的 `Retry-After` 等待后再重试。每个后端进程默认允许每份凭据每分钟发起 120 次机器请求，部署时可以调整上限。

平台尚未发布通用 SDK 包。你可以参考 [SDK](/zh-cn/integrations/sdk/) 构建自己的客户端。
