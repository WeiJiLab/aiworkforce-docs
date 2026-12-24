---
title: "通过 MCP 接入工作空间"
description: "在 Qoder IDE 或 Cursor 中连接 AI Workforce，选择工作空间，查询项目记忆和 Story。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-24"
  sourceHash: "ae1cd2a45c03930796fa4cc7a93dad7281e87ff18db20cacdaa0d7189fec7ade"
---

想知道团队上次怎么处理重复退款？通过模型上下文协议（MCP），你可以在常用的 AI 客户端里查找团队经验，查看关联的 Story，并在确认后更新进展。无需先创建数字员工。

## 连接前

- 向管理员确认当前部署已提供工作空间 MCP 服务，并获取平台的 HTTPS 地址。
- 你需要目标工作空间的[执行权限](/zh-cn/administration/teams-access/)。只读成员无法授权。查询记忆不需要看板，创建 Story 需要至少一个可用看板。

## 1. 添加远程服务

在客户端添加 **Streamable HTTP** 服务，命名为 `aiworkforce`。将下面的 `example.com` 换成团队的平台域名，保留 `/mcp`。使用网页授权时只填 URL。

```json
{
  "mcpServers": {
    "aiworkforce": {
      "url": "https://example.com/mcp"
    }
  }
}
```

- **Qoder IDE**：打开 **设置 → MCP 服务 → 添加**，选择项目级配置。也可以将上面的服务加入项目的 `.qoder/mcp.json`。在 **项目级** 列表中，将鼠标移到服务名上，点击右侧的钥匙图标。
- **Cursor Agent CLI**：将服务加入项目的 `.cursor/mcp.json`，在项目目录依次运行 `agent mcp enable aiworkforce` 和 `agent mcp login aiworkforce`。

已有其他服务时，只把 `aiworkforce` 这一项加入现有的 `mcpServers`，保留原配置。

## 2. 在浏览器中授权

确认请求由你刚刚发起，再登录 AI Workforce。核对客户端、当前账号、工作空间名称和编号，点击 **允许访问**。浏览器会将结果返回本机客户端。

一次连接只授权一个工作空间。只有一个可用空间时，页面会预选，仍需你确认。有多个时，请手动选择。没有可选空间时，请联系管理员开通执行权限，或点击 **申请加入团队**，获得权限后重新连接。

## 3. 先试一次只读查询

回到客户端，确认服务列出六个工具。把「退款」换成团队熟悉的关键词，发送以下请求。

```text
只用 aiworkforce 的工具搜索与「退款」有关的项目记忆和 Story。
列出匹配的看板、卡号和状态，按卡号读取第一条匹配的 Story，概括验收条件。
没有匹配时告诉我。不要保存记忆、创建或修改 Story。
```

能看到工具调用成功和查询结果，就说明连接可用。结果为空时，先核对授权空间和关键词。

## 4. 在测试空间试用写入

保存的记忆会立即与空间成员共享。请勿写入密钥、客户资料或未经确认的结论。绑定外部看板时，卡片变更可能同步到外部系统。新建 Story 默认暂停执行。

```text
在测试空间保存一条项目记忆「退款去重」：重试前核对支付流水号，避免重复退款。
创建 Story「验证退款去重」，描述为「模拟重复回调」，验收条件是「同一笔支付只退款一次」。
如果有多个看板，先让我选择。创建后读取新卡，用读到的版本将状态更新为
in_progress，进展写「已准备测试数据」。最后重新读取并报告卡号、版本和状态。
```

| 任务                       | MCP 工具                                       |
| -------------------------- | ---------------------------------------------- |
| 搜索和保存项目记忆         | `search_project_memory`、`save_project_memory` |
| 搜索 Story、按卡号查看详情 | `search_stories`、`get_story`                  |
| 创建 Story、更新正文或进展 | `create_story`、`update_story`                 |

## 无法打开浏览器时

如果客户端支持自定义请求头，可在同一地址手动配置以下两项。使用 AI Workforce 个人访问令牌（PAT）。工作空间地址中 `/workspaces/53` 对应的编号是 `53`。请使用客户端的密钥存储，避免将令牌写入项目仓库或聊天记录。

```http
Authorization: Bearer <PAT>
X-Aiwo-Workspace: 53
```

## 常见问题

- **Qoder 显示 0 个工具**：确认已完成网页授权，再从「全部」切回「项目级」刷新列表。
- **需要切换空间**：断开当前授权，重新连接并选择目标空间。OAuth 令牌绑定已选空间，不能通过请求头切换。
- **更新时版本冲突**：用 `get_story` 读取最新版本，核对他人的修改，再将最新版本号作为 `expected_version` 提交。
