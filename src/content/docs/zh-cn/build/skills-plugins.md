---
title: "能力总览"
description: "看清 Skills、Plugins、工具和 MCP 依赖如何拆分同一个 Agent 包。"
sidebar:
  label: 能力总览
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "d43501671f43b9479f5e21a8417e81ebdaa1dcbc90e94b32597859da0264f9be"
---

研究助手怎样整理资料？你可以按 [Skills](/zh-cn/build/skills/) 指南编写这套方法，再按 [Plugins](/zh-cn/build/plugins/) 指南打包。需要读取外部资料时，先确认员工可以调用哪些[工具](/zh-cn/build/tools/)，在 [MCP 依赖](/zh-cn/build/mcp-integration/)中列出所需服务，再按 [MCP 集成](/zh-cn/integrations/mcp/)指南配置连接。

| 页面     | 主要内容                     | 需要另行处理的事项     |
| -------- | ---------------------------- | ---------------------- |
| 能力总览 | 技能、插件和工具如何配合     | 编写技能文件和插件清单 |
| Skills   | `SKILL.md`：输入、方法、输出 | 发布和授权             |
| Plugins  | 包的元数据、版本和应用       | 方法的步骤             |
| 工具     | 声明的工具和授权之间的差别   | MCP 传输和认证         |
| MCP 依赖 | 岗位期望的服务名             | 端点、凭据和客户端     |

研究助手的 **Plugin** 可以包含处理资料的 **Skill** 和相关智能体。你可以参考 [Agent 定义](/zh-cn/build/employee-definition/)写明岗位职责、可使用的资料和报告格式。校验包后，打开员工实例并刷新 **Methods and capabilities**，核对技能是否可用。最后请逐一检查实例上配置的外部服务连接。

## 相关指南

- [员工架构](/zh-cn/build/architecture/)
- [Skills](/zh-cn/build/skills/)
- [Plugins](/zh-cn/build/plugins/)
- [MCP 依赖](/zh-cn/build/mcp-integration/)
