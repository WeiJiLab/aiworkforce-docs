---
title: "Agent 编排"
description: "跟进卡片和批次在各条泳道中的进展，并在需要时接管或交还任务。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "40ea9716decf3683d8cf86ace18558862e6e6617df8ddc8adbf32db5e49f97d4"
---

在软件工厂中，工作台会按编排规则将卡片和批次推进到下一条泳道。每条泳道的会话都有独立的执行上下文。多张卡片需要一起部署到测试环境或一起验证时，团队可以把它们编入同一批次。

## 沿模板跟进卡片

打开[看板](/zh-cn/workflows/kanban-workbench/)，查看卡片当前所在的泳道和报告，按交接配置确认下一步。例如，需求澄清后，开发员工会提交变更。进入验证泳道后，你可以在[批次](/zh-cn/software-factory/batch-management/)中查看哪些变更一起接受了测试。

操作共享批次前，请先核对成员。批次中的每张卡片都可能受到影响。要确认开发会话中提交的变更是否已经通过测试或合并，请查看该批次的测试和合并记录。

## 人工接管与交还<span id="让人能够停下流程"></span>

你可以直接在卡片上回答问题。如果接管任务，卡片会保留当前状态并停止自动推进。处理完毕后请主动交还卡片，即使恢复了暂停的流程，接管状态也不会自动解除。其他交接方式见[Agent 交接](/zh-cn/automate/agent-handoff/)。

泳道中的员工会使用已经配置的工具权限和运行时。若要调整执行环境或更换执行员工，请参阅 [Harness](/zh-cn/software-factory/harness/)和[任务分派](/zh-cn/software-factory/dispatch/)。
