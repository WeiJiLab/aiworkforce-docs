---
title: "示例项目"
description: "以研究助手为例，查看 Agent 包如何组织岗位定义、插件清单和技能文件。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "ce18b8b9fb5d34d7106b94694828236780eb00ad35c503da818255dd6b475e3b"
---

这个示例展示了研究助手的 Agent 包结构。研究助手可以根据你提供的材料撰写简报。如果有人要求直接发布这些材料，它应该拒绝并说明职责范围。

## 示例包含什么

```text
research-assistant/
├── .claude-plugin/plugin.json
├── .aiworkforce/employee.yaml
├── .aiworkforce/rule.md
├── README.md
└── skills/main/SKILL.md
```

你可以按以下顺序查看研究助手的配置和测试方法。

1. 先用[员工架构](/zh-cn/build/architecture/)对照上面的目录，了解各文件的用途。
2. 参考 [Agent 定义](/zh-cn/build/employee-definition/)核对岗位职责和清单字段。
3. 按 [Skills](/zh-cn/build/skills/) 指南查看 `SKILL.md` 中的输入、步骤和输出要求。
4. 用[员工测试](/zh-cn/build/testing/)中的三类请求试用研究助手，再按 [Agent 评测](/zh-cn/software-factory/evaluation/)指南检查结果。

## 目录里没有的东西

示例目录不提供市场安装或 ZIP 下载。使用示例前，请把 `id` 换成工作空间中对应资源的实际标识。构建者校验包后，可以按[发布与分发](/zh-cn/build/publishing/)指南发布模板，供团队成员创建实例。

要跟进一次完整的软件交付，可以参考[从 Issue 到 Pull Request](/zh-cn/recipes/issue-to-pr/)和[配置并运行交付看板](/zh-cn/getting-started/first-software-factory/)。
