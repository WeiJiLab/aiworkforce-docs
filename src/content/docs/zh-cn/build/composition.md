---
title: "Agent 组合"
description: "把简报中的来源核对工作交给子 Agent，并在执行轨迹中检查调用结果。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-19"
  sourceHash: "82e9042a64aa672b4e968bb48cd79bfaff9e3011ab7dafda324257f5cf6ec4d5"
---

数字员工可以把部分工作委派给子 Agent。例如，研究助手可以请子 Agent 核对简报的来源，再根据核对结果修改简报。研究助手作为父 Agent，需要对最终的简报负责。

在 Agent 包中，子 Agent 的定义保存在 `agents/*.md` 文件里。你可以通过 hooks 扩展执行过程，并在执行轨迹中查看运行时调用了哪些扩展。

## 何时拆分

如果一部分工作有明确的输入和范围，而且父 Agent 能够检查返回结果，就可以把它拆成子任务。可复用的方法可以写成 Skill，供不同任务调用。父 Agent 汇总结果时必须遵守员工定义中的输出要求和职责限制。

需要人做决定时，可以使用[人工确认](/zh-cn/user-guide/human-approval/)或在交付卡片上接管任务。跨会话和跨运行的交接记录见 [Agent 交接](/zh-cn/automate/agent-handoff/)。

## 子 Agent 的调用记录<span id="证明委派发生过"></span>

例如，给研究助手一份包含三条结论的简报，其中一条有明确的来源，一条缺少依据，一条来源含糊。请研究助手委派子 Agent 核对来源。打开执行轨迹，查看子 Agent 收到了哪些材料、返回了什么判断，以及父 Agent 怎样修改了最终简报。

如果找不到子 Agent 的调用记录，请核对 Agent 包中的定义，并检查当前运行时是否支持委派。详见 [Hooks 与 subagents](/zh-cn/build/hooks-subagents/)。

## 子 Agent 的权限与职责<span id="守住边界"></span>

子 Agent 只能在执行员工和运行时允许的范围内访问工具、仓库和 MCP 服务。请在简报中注明各部分由哪个 Agent 完成，方便审阅人追查结论的来源。
