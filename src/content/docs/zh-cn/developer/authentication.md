---
title: "身份认证"
description: "为管理 API、自动化调用和设备执行选择正确的 Bearer 凭据。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "de8a12ecfe812ea9e6845c7b88b281060336666819b2985d52cebd9abde85ca9"
---

AI Workforce 为不同调用者使用不同凭据。将 Token 视为不透明的密钥，并使用端点要求的凭据。登录 Token、Personal Automation Token、供应商 Token 与设备凭据不能互换。

## 凭据类型

| 凭据                       | 用途                                            | 获取方式                                                  |
| -------------------------- | ----------------------------------------------- | --------------------------------------------------------- |
| 登录访问 Token             | 工作空间、Job 配置等登录用户管理 API            | `POST /api/auth/login`。                                  |
| Personal Automation Token  | 通过机器 API 调用、读取或取消允许的已注册自动化 | 自动化 Token 管理，或 `POST /api/automation-tokens`。     |
| 平台 Personal Access Token | 受支持的平台身份、MCP 或运行时流程              | 现有个人访问 Token 设置和轮换流程，仅用于明确支持的入口。 |
| 供应商凭据                 | 访问 GitHub、GitLab、Codeup 等上游系统          | 工作空间凭据管理或供应商专属连接流程。                    |
| 设备凭据                   | 认证已配对的执行电脑                            | 设备 daemon 的私有配对流程。                              |

## 登录并验证身份

示例使用本地后端的默认地址和占位凭据。访问远程服务时，请换成实际部署的 HTTPS 域名，并在本地提供登录凭据。

```bash
curl --request POST 'http://localhost:8080/api/auth/login' \
  --header 'Content-Type: application/json' \
  --data '{"email":"you@example.org","password":"<YOUR_PASSWORD>"}'
```

成功响应使用 `code: 0`，在 `data` 中包含 `access_token`、`token_type` 和 `user`。后续以 Bearer 方式传入返回的 Token：

```bash
curl 'http://localhost:8080/api/auth/me' \
  --header 'Authorization: Bearer <LOGIN_ACCESS_TOKEN>'
```

平台使用自定义的签名访问 Token，客户端应原样传递 Token，不要按 JWT 格式解析。服务端会检查有效期、用户和账号凭据版本。如果系统要求修改临时密码，请先完成修改再执行管理操作。

## 创建有范围的机器凭据

外部自动化应由有权操作目标 Job 的用户登录后配置。通过 `POST /api/automation-tokens` 选择所需 scope（`automation:invoke`、`automation:read` 或 `automation:cancel`），在 `allowed_definition_ids` 中指定 Job，按使用周期设置 `expires_at`。自动化页面的通用**令牌**表单会为所选 Job 签发三个 scope，表单中没有有效期字段。

创建成功后，请将响应中的 Token 明文保存到调用方的密钥库。平台会检查 Token 是否过期或已撤销。调用 Job 时，平台也会核对调用方当前的访问权限。读取运行状态、查看审计记录或取消运行时，平台会检查 Token 的权限范围、允许访问的 Job 列表和运行记录的归属。收回工作空间访问权限时，请一并撤销相关 Personal Automation Token，以免调用方继续访问已有运行记录。

## 处理访问拒绝

`401` 表示需要该端点接受的有效凭据。登录过期时重新认证，不要无限重试旧 Token。权限或校验错误需要检查工作空间成员关系、授权、Token scope、允许的 Job ID 及 Job 状态。供应商授权问题应在对应连接中修复，替换登录 Token 不能修复已撤销的仓库 Token。

不要把 Token 放进 URL、版本库、提示词、截图或共享终端历史。向 Issue 附上示例输出前，先移除凭据。

## 相关文档

- [API 参考](/zh-cn/developer/api-reference/)
- [CLI、SDK 与协议入口](/zh-cn/developer/cli-sdk/)
- [安全与数据边界](/zh-cn/deployment/security/)
