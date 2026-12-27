---
title: "Skills"
description: "编写可复用 Skill：写明输入、方法和人可以检查的输出。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "a97974c95c8fe2588f54ee9c6743e2273a1cf0f55ed227a4c3aad5b5395dd378"
---

Skill 把一类任务的输入、操作步骤和输出要求写成可复用的方法。你可以在员工定义中指定先使用哪个 Skill。职责相近的员工可以共用同一套方法。打包和分发步骤见 [Plugins](/zh-cn/build/plugins/) 与 [Skills 和 Plugins](/zh-cn/build/skills-plugins/)。

<div id="把-skill-放进员工包" aria-hidden="true"></div>

## 把 Skill 放进 Agent 包

为入口 Skill 创建 `skills/main/SKILL.md`。目录名就是 `entry_skill` 和工作流引用使用的标识。下面的例子对应[Agent 定义](/zh-cn/build/employee-definition/)中的研究助手：

```markdown
---
name: main
description: Prepare a research brief from materials supplied by the user.
---

## Inputs

Ask for research_materials if none are available.
Use research_question to focus the brief when it is supplied.

## Method

1. Read only the supplied materials.
2. Separate supported findings from assumptions.
3. Cite the source for each finding.
4. List questions the materials do not answer.

## Output

Return a research_brief with findings, references, and open questions.
Do not publish or send the brief.

## Stop

If the request is to send, publish, or change an external system, stop and say that work is outside this skill.
```

请写出审阅人可以核对的步骤和结果。例如，要求研究助手为每条结论注明来源，审阅人就能逐条查证。请勿在 Skill 文件中填写凭据和主机名。

## 岗位与入口 Skill 的关联<span id="把它接到岗位上"></span>

在 `employee.yaml` 中，`entry_skill: main` 必须指向这个目录。`router.md` 必须引用同一个 Skill，并说明缺少必需输入时该如何处理。如果只添加文件而没有更新引用，员工就不会把它作为入口 Skill 使用。

添加第二个 Skill 时，请为它创建独立目录，并说明它负责的任务。多个 Agent 可以引用同一个 Skill，避免重复维护相同步骤。子 Agent 的定义放在 `agents/*.md` 中，详见 [Agent 组合](/zh-cn/build/composition/)。

## 员工实例中的 Skill 验证<span id="确认跑起来的是这个-skill"></span>

提交构建前，请先校验 Agent 包，再分别用材料齐全、缺少材料和超出职责范围的请求测试。发布后，请打开员工资料并刷新 **Methods and capabilities**，查看实例上的 Skills。如果找不到刚修改的 Skill，请核对实例使用的模板、包版本和已应用的配置。

如果某个步骤需要访问外部系统，请在 Skill 中说明何时调用相应的 [MCP 服务](/zh-cn/build/mcp-integration/)或[工具](/zh-cn/build/tools/)，再为员工单独配置连接并授权。

## 相关指南

- [Agent 定义](/zh-cn/build/employee-definition/)
- [Plugins](/zh-cn/build/plugins/)
- [员工测试](/zh-cn/build/testing/)
