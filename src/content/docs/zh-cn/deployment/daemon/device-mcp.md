---
title: "配置设备 MCP"
description: "在个人设置中编辑 MCP 服务 JSON，为每台设备选择共享配置、独立配置或停用。"
sidebar:
  label: 设备 MCP
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-30"
  sourceHash: "20344ff3e28dd1063c8a5bc4d1a224d8a7ae9521754bdd8ef7429780b75e97b9"
---

设备 MCP 让员工会话可以使用分配到的电脑上运行的 MCP 工具。平台在每轮开始时读取该设备的配置，由 daemon 在那台电脑上启动配置中的服务。

平台和 daemon 都需要支持设备 MCP 配置。编辑前，先配对电脑并确认设备在线。[配对电脑](/zh-cn/deployment/daemon/my-machines/)

## 设置共享 MCP

1. 打开**个人设置 → 设备连接**。
2. 展开**共享 MCP 配置**，编辑 `mcp.json`。可以用**插入 Chrome DevTools 示例**填入示例，再用**格式化 MCP JSON**检查和整理内容。
3. 点击保存图标。选择**沿用共享配置**的设备会在下一轮会话使用新配置。

## 选择单台设备的配置

在**我的设备**中打开设备详情，展开**设备 MCP**。在**设备 MCP 配置来源**中选择一项并保存。

| 选项         | 生效方式                             |
| ------------ | ------------------------------------ |
| 沿用共享配置 | 使用当前账号的共享 MCP 配置。        |
| 设备独立配置 | 以该设备保存的 JSON 为完整服务列表。 |
| 停用         | 在这台电脑上停用设备 MCP。           |

## 编写 JSON

在 `mcpServers` 中最多添加四个 stdio 服务。将可执行文件写入 `command`，每个参数单独写入 `args`。`env` 的值使用 `${env:API_TOKEN}` 这样的引用，并在执行电脑上将对应变量提供给 daemon 进程。需要清空共享配置时，保存 `{"mcpServers": {}}`。

下面是编辑器内置的 Chrome DevTools 示例。运行时，daemon 需要能在自己的 `PATH` 中找到 `npx`。

```json
{
  "mcpServers": {
    "Chrome DevTools": {
      "command": "npx",
      "args": [
        "-y",
        "chrome-devtools-mcp@1.14.0",
        "--headless",
        "--isolated",
        "--no-usage-statistics",
        "--no-performance-crux"
      ],
      "env": {}
    }
  }
}
```

## 在会话中验证

在 Claude Code 员工会话发送第一条消息前，通过**执行位置**选中电脑。开始执行后，会话会提示加载了多少个设备 MCP 工具，发现工具失败时会显示错误。如果服务启动失败，检查 daemon 能否找到对应的可执行文件和环境变量，再发一条消息重试。[会话执行位置](/zh-cn/deployment/daemon/session-execution/)
