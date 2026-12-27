---
title: "MCP 依赖"
description: "在岗位清单中声明员工需要的 MCP 服务，再到测试实例中检查连接和账号授权。"
sidebar:
  label: MCP 依赖
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "1b719c4b178ba6e63eea15926c6d1af9a509fb569ae4fded254a6c15714e6151"
---

数字员工可以通过模型上下文协议（Model Context Protocol，MCP）调用外部服务的工具。请先在岗位模板里列出所需的服务，再按 [MCP 集成](/zh-cn/integrations/mcp/)指南查找并配置服务端点。安装后，请连接外部账号并授权，再让数字员工试读一份允许访问的资料，确认工具能返回预期内容。

## 声明能力

员工定义中的 `mcp_servers` 用于说明服务用途：

```yaml
mcp_servers:
  - name: knowledge-search
    description: 检索本岗位可访问的知识来源
```

平台会从应用到员工实例的模板、插件和平台设置中读取连接配置。清单中的服务说明不包含这些连接信息。

## 提供连接配置

构建者可以在模板或插件的管理页面修改连接配置，应用到员工实例后才会生效。连接模板可以引用个人配置中的值。如果平台无法读取某个必填值，对应的服务就无法使用。请勿在员工 YAML、技能正文、示例或聊天消息中填写凭据。

云端业务连接支持 HTTP/SSE 服务。若要使用设备上的工具，请在会话中授予设备访问权限。调用外部服务也需要单独授权，仅在包中声明执行位置或服务名称无法获得这些权限。

工具缺失时，请先确认实例已应用预期的配置，再按提示重新连接需要授权的账号。如果两个来源为同名服务提供了不同的配置，请在原模板或插件中消除冲突。

## 验证已应用的配置

将模板或插件应用到测试实例，再按 [Docs 中的连接与检查员工工具](/zh-cn/integrations/employee-tools/) 检查实例、完成账号授权，并尝试一次小范围读取。分别核对 Agent 包元数据、已安装的连接配置和外部账号授权。

## 相关文档

- [数字员工](/zh-cn/user-guide/ai-employees/)
- [Skills 与 Plugins](/zh-cn/build/skills-plugins/)
- [平台架构](/zh-cn/developer/architecture/)
