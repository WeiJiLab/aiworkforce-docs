---
title: "Agent 编排"
description: "协调泳道会话和批次，让相关卡片一起前进，同时不藏起人工决定。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "40ea9716decf3683d8cf86ace18558862e6e6617df8ddc8adbf32db5e49f97d4"
---

软件工厂里的编排，是工作台把卡片和批次沿泳道推进。它不是通用的多 Agent 运行时。每条泳道会话保持自己的执行上下文。当某个阶段（例如测试发布或测试验证）要一起处理多张卡片时，批次把它们组合起来。

## 沿模板跟进卡片

打开[看板](/zh-cn/workflows/kanban-workbench/)，检查当前配置的泳道。例如，需求员工确认范围，开发员工提交变更，验证泳道在[批次](/zh-cn/software-factory/batch-management/)中测试变更。逐阶段查看报告中的结论，并按交接配置检查下一站。

对共享批次的操作可能影响其中每张卡片。确认前先看成员。开发阶段一次成功的对话只是一条记录。批次的测试和合并记录回答的是别的问题。

## 让人能够停下流程

在卡片上回答问题。如果人接管，自动推进会停止，当前状态会保留。明确交还工作。只恢复暂停并不能清除接管。[Agent 交接](/zh-cn/automate/agent-handoff/)把这种卡片级交接与继续会话、进程内 subagent 作了比较。

编排不授予工具，也不选择运行时。泳道上的员工使用已经配置的授权和运行时。见 [Harness](/zh-cn/software-factory/harness/)和[任务分派](/zh-cn/software-factory/dispatch/)。
