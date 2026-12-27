---
title: "Plugins"
description: "将技能和相关 Agent 打包，校验后按版本发布并应用到员工实例。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "1aa35ce1a41433a227c2c69261109fd2016fc7c425e0b9e00ae39ce1ea508d5d"
---

插件（Plugin）把岗位定义、技能（Skill）和相关 Agent 打包在一起。岗位定义会指定员工的职责和入口 Skill。团队成员从已发布模板创建员工，或将已启用的包应用到工作空间中的员工实例，即可使用对应的技能。

## 包元数据

Agent 包包含 `.claude-plugin/plugin.json`、`.aiworkforce/employee.yaml`、`.aiworkforce/router.md`、README 和 `skills/`。最小插件文件：

```json
{
  "name": "research-assistant",
  "version": "0.1.0",
  "description": "Prepare research briefs from supplied materials."
}
```

`name` 是包名，员工的 `id` 应与包名对应。如果修改了员工的行为，请更新包版本。用旧模板创建的员工不会随版本号的变化自动更新。

## 插件内容与外部依赖<span id="什么放进插件"></span>

请将可复用的工作方法写入 [Skills](/zh-cn/build/skills/)，并在[Agent 定义](/zh-cn/build/employee-definition/)中说明岗位职责和入口技能。如果父 Agent 需要委派一项具体工作，可以在 `agents/*.md` 中定义子 Agent。详见 [Agent 组合](/zh-cn/build/composition/)。

可以在包中用服务名声明 MCP 依赖。请单独保管凭据、令牌和主机密钥，并在实例中为外部账号授权。配置步骤见[工具](/zh-cn/build/tools/)和 [MCP 服务](/zh-cn/build/mcp-integration/)。

如果需要从工作空间或工具结果打开专用界面，可以[开发 Plugin App](/zh-cn/developer/plugin-apps/)。

## 应用并检查

在构建器中校验包，然后提交构建。在把包视为可发布之前，处理缺失文件和暴露的凭据。发布后创建或刷新工作空间实例，打开 **Methods and capabilities**。实例显示的是实际应用的 Skills 和工具。

如果两个包为同名服务提供了不同的配置，请在源文件中解决冲突。如何把校验过的包发布为工作空间模板，见[发布与分发](/zh-cn/build/publishing/)。

技能和插件的配合方式见 [Skills 和 Plugins](/zh-cn/build/skills-plugins/)。
