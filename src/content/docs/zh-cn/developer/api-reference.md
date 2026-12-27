---
title: "REST API"
description: "通过真实管理与自动化 HTTP 端点集成平台，包含请求示例、幂等与异步运行处理。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-17"
  sourceHash: "0980479ac92bdeeca27d6ba8033e43b92d6fd340dd634f9ca8d6b3ecb17c860c"
---

本页覆盖当前核心 HTTP 契约：登录、发现工作空间资源，以及调用已注册自动化。路径相对于平台后端。示例使用本地开发地址 `http://localhost:8080`，远程访问时替换为实际 HTTPS 域名。

FastAPI 默认通过 `/openapi.json` 提供接口定义（Schema）。构建客户端或升级后端时，请读取当前部署的 Schema，核对使用的路径、参数和返回值。管理接口可能随版本变化。

## 管理端点

使用[身份认证](/zh-cn/developer/authentication/)中说明的登录访问 Token。

| 方法与路径                             | 用途                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| `POST /api/auth/login`                 | 使用 JSON `email`、`password` 登录。                                           |
| `GET /api/auth/me`                     | 读取当前认证用户。                                                             |
| `GET /api/workspaces`                  | 列出可访问的工作空间。                                                         |
| `GET /api/automations`                 | 根据工作空间授权列出可见 Job，可用 `workspace_id`、`workspace_agent_id` 筛选。 |
| `GET /api/automations/{definition_id}` | 读取 Job 与配置。                                                              |
| `POST /api/automation-tokens`          | 签发有范围的 Personal Automation Token。                                       |

例如，先读取真实工作空间 ID，再查询工作空间 `7` 的 Job：

```bash
curl 'http://localhost:8080/api/workspaces' \
  --header 'Authorization: Bearer <LOGIN_ACCESS_TOKEN>'

curl 'http://localhost:8080/api/automations?workspace_id=7' \
  --header 'Authorization: Bearer <LOGIN_ACCESS_TOKEN>'
```

## 签发机器 Token

先创建并发布目标 Job，将凭据限制到其真实定义 ID：

```bash
curl --request POST 'http://localhost:8080/api/automation-tokens' \
  --header 'Authorization: Bearer <LOGIN_ACCESS_TOKEN>' \
  --header 'Content-Type: application/json' \
  --data '{"name":"Documentation integration","scopes":["automation:invoke","automation:read"],"allowed_definition_ids":["<DEFINITION_ID>"]}'
```

响应中的 `data.token` 包含新密钥，普通 Token 列表不会再显示明文。只有调用者需要取消运行时，才添加 `automation:cancel`。

## 启动并检查运行

外部调用 API 使用 Personal Automation Token。Job 必须已有发布版本且处于启用状态。`input` 对象必须符合该版本的 Schema，请求不能覆盖员工、工具或任务配置。

```bash
curl --request POST \
  'http://localhost:8080/api/automation/v1/automations/<DEFINITION_ID>/runs' \
  --header 'Authorization: Bearer <PERSONAL_AUTOMATION_TOKEN>' \
  --header 'Content-Type: application/json' \
  --header 'Idempotency-Key: docs-request-001' \
  --data '{"input":{}}'
```

接口返回 HTTP `202`，在 `data` 中提供运行记录，包括 `id`、`definition_id`、`version_id`、`status` 与 `reused`。只有 Job 的输入 Schema 允许时，空输入才有效。`202` 只表示异步工作已接收，需要继续读取后续状态与结果：

```bash
curl 'http://localhost:8080/api/automation/v1/runs/<RUN_ID>' \
  --header 'Authorization: Bearer <PERSONAL_AUTOMATION_TOKEN>'
```

运行响应还包含 `output`、`summary`、`error` 和生命周期时间。`GET /api/automation/v1/runs/{run_id}/audit` 读取审计视图。具备取消 scope 时，`POST /api/automation/v1/runs/{run_id}/cancel` 可以请求取消运行。提交取消请求后，请检查底层进程是否已经停止。

## 重试与错误

如果因响应丢失而重试，请复用同一个 `Idempotency-Key`，避免重复启动任务。键的长度不能超过 200 个字符。服务会按凭据和请求检查这个键。如果同一凭据用相同的键提交不同的输入或 Job，服务会拒绝请求。只有需要启动新任务时才生成新键。

请同时检查 HTTP 状态和响应体。业务请求成功时，响应体为 `{ "code": 0, "message": "ok", "data": ... }`。认证失败会返回 `401`，权限不足可能返回 `403`。请求校验失败通常返回 `422`，已映射的状态冲突会返回 `409`。触发限流时，请按 `429` 响应中的 `Retry-After` 等待后再试。每个后端进程默认允许每份凭据每分钟发起 120 次机器请求，部署时可调整上限。

## 相关文档

- [自动化基础](/zh-cn/automate/fundamentals/)
- [CLI、SDK 与协议入口](/zh-cn/developer/cli-sdk/)
