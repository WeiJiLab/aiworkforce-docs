---
title: "给数字员工交办任务"
description: "打开会话，向数字员工交办一项明确的任务，并在同一会话里跟进。"
sidebar:
  label: "交办任务与跟进会话"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
  sourceHash: "a9be65591117859d202218aafa29d92b3d76f901056df72d80460b6eec91bddd"
---

在工作空间侧栏选择一名已就绪的数字员工，打开会话，说明预期产出和验收标准。如果空间里还没有合适的员工，请有管理权限的同事[初始化数字员工](/zh-cn/getting-started/first-employee/)。

## 试一试：从 Home 找到数字员工

在主智能体里问「产品研发团队有哪些员工？」，再点左侧的「测试发布」，给正在跟踪流水线的员工补一句验收要求。点「主智能体」可以回到刚才的名单。演练使用示例数据。

<iframe src="/illustrations/workforce-home.html" title="交互示例：从 Home 查看团队并跟进员工会话" style="width:100%;height:clamp(34rem, 72vh, 46rem);border:0;border-radius:12px;"></iframe>

[单独打开 Home 演练](/illustrations/workforce-home.html)

## 开启有效会话

选择符合员工职责的目标，在同一条请求里写清期望输出、限制和验收标准。附上任务需要的资料，或指出它们的位置。见[提供任务上下文](/zh-cn/user-guide/knowledge-context/)。

例如，要求基于给定原文整理摘要、列出待确认问题，或提出实现方案。说明员工应该只调查，还是允许修改文件。要求执行某项操作，不会自动授予缺失的连接权限。

发送前检查会话的[权限模式](/zh-cn/user-guide/sessions-planning/#选择执行边界)。

## 保持上下文聚焦

纠正遗漏或澄清当前任务时，继续使用原会话。指出需要修改的具体要求，并说明下一次结果如何验收。通过员工的历史会话返回之前的工作，可以置顶需要经常查看的会话。

目标或工作背景发生明显变化时，开启新会话。多个无关项目混在一次对话中，会增加审核难度，尤其是会话还关联文件和执行记录时。

## 执行中与执行后检查

发出任务后，关注会话状态和工具活动。员工返回结果后，对照原始要求检查。见[查看执行进度](/zh-cn/user-guide/sessions-planning/)和[审阅结果与产物](/zh-cn/user-guide/artifacts-evidence/)。

## 处理不完整结果

缺少输入时，在会话中补充材料。连接不可用时，请空间创建者、团队 leader 或管理员核对授权。见[团队与访问权限](/zh-cn/administration/teams-access/)。执行失败时，先阅读可见错误再决定是否重试；重复发送指令不会修复不可用的执行环境。

## 跟进长任务

发送前在输入框核对执行位置、模型和权限。运行中可展开当前动作或子智能体步骤，查看输入输出。遇到文件修改时，检查具体差异。对话回合结束后，单独核对后台任务的状态。主智能体提示模型请求失败时，先检查已完成的动作，再选择其他[可用模型](/zh-cn/models/channels/)并重试。
