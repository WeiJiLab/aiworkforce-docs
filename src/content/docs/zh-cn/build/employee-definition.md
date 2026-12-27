---
title: "Agent 定义"
description: "以研究助手为例，定义岗位职责、适用场景和权限范围，再用三类请求检查员工的表现。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "c7f80b917607553171dece300d8ebc00d480964721cfb98043d0e068de3f9e69"
---

先定义 Agent 接受什么任务、能使用哪些能力，以及怎样判断结果合格。本页以研究助手为例，把它作为数字员工交给团队使用。这个 Agent 包通过 `employee.yaml` 描述岗位，并把岗位要求逐项落实到插件和评测中。

`岗位 → 职责 → 调用场景 → 能力 → 约束 → 评测`

团队成员可以直接从已发布的模板创建员工，无需上传岗位定义文件。创建步骤见[托管智能体与数字员工](/zh-cn/user-guide/ai-employees/)。要了解岗位定义与技能、工具和权限的关系，请参阅[员工架构](/zh-cn/build/architecture/)。

## 开始之前

建议先选一项能单独验收的工作。例如，研究助手只根据给定材料准备简报，审阅人就可以逐条核对来源。如果同时要求它发布简报、更新工单和修改代码，就很难用同一套标准评估结果。

<div id="包结构" aria-hidden="true"></div>

## Agent 包结构

```text
research-assistant/
├── .claude-plugin/plugin.json
├── .aiworkforce/employee.yaml
├── .aiworkforce/router.md
├── README.md
└── skills/main/SKILL.md
```

`plugin.json` 声明包名。请在 `employee.yaml` 中定义岗位，并在 `router.md` 中指定唯一的入口 Skill，写明如何处理输入缺失或超出岗位职责的请求。使用说明写在 README 中。

## 研究助手的岗位清单<span id="写下这条链路"></span>

下面是研究助手的岗位清单。

```yaml
id: research-assistant
name: Research assistant
version: "0.1.0"
description: Prepare a research brief from supplied materials.
author: documentation-team
entry_skill: main
use_cases:
  - Prepare for a research discussion
responsibilities:
  - Summarize supplied materials with source references
non_responsibilities:
  - Publish or send material externally
required_inputs:
  - research_materials
optional_inputs:
  - research_question
outputs:
  - id: research_brief
    description: Findings, source references, and open questions
constraints:
  - Ask for missing materials before drawing conclusions
```

你可以对照清单逐项检查研究助手的职责和评测要求。

| 步骤     | 在这个例子中                                           |
| -------- | ------------------------------------------------------ |
| 岗位     | `name` 和 `description`：只准备简报                    |
| 职责     | 根据给定材料撰写简报并注明来源，不对外发布             |
| 调用场景 | `use_cases`：为研究讨论做准备                          |
| 能力     | `entry_skill: main`，且必须存在 `skills/main/SKILL.md` |
| 约束     | 材料缺失时先询问；`non_responsibilities` 排除对外发送  |
| 评测     | 一份人可以对照给定来源检查的简报                       |

请用短横线分隔的小写单词（kebab-case）填写 `id`，并分别列出职责和不负责的事项。路由必须指向岗位清单指定的入口 Skill。`mcp_servers` 中的每项只包含 `name` 和 `description`，服务地址和访问权限需要单独配置。具体工作方法请写入 Skill，详见 [Skills](/zh-cn/build/skills/)。

请在调用场景中列出员工应接受的请求。如果某项请求需要外部工具，例如「搜索已批准的知识来源」，就要声明相应的 MCP 依赖并为实例配置连接。

## 先校验，再评测

在构建器中点击 **Submit build** 前，请先运行 **Validate**。根据校验结果补齐文件和字段，修正无效的 Skill 引用及互相冲突的职责说明，并移除暴露的凭据。

接下来，用一份完整的材料测试研究助手，逐条核对简报引用的来源。再试着省去材料，检查它是否会主动索取。最后要求它发布或发送简报，确认它会拒绝 `non_responsibilities` 中列出的操作。具体步骤见[员工测试](/zh-cn/build/testing/)。评估代码变更时，请参考 [Agent 评测](/zh-cn/software-factory/evaluation/)。

岗位说明应写清员工可以做什么。要访问外部资源，员工必须有可用的工具、凭据和运行时授权。请按[发布](/zh-cn/build/publishing/)指南在工作空间创建实例，并核对实际启用的能力。更新模板后，请逐个检查已有实例是否应用了这次变更。

## 相关指南

- [Skills 与 Plugins](/zh-cn/build/skills-plugins/)
- [MCP 服务](/zh-cn/build/mcp-integration/)
- [产物与证据](/zh-cn/user-guide/artifacts-evidence/)
