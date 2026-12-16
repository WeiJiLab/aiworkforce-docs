---
title: "Agent orchestration"
description: "Coordinate lane sessions and batches so related cards move together without hiding a human decision."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Orchestration in Software Factory is the workbench moving cards and batches through lanes. It is not a general multi-agent runtime. Each lane session keeps its own execution context. A batch groups cards when a stage, such as Test deployment (测试发布) or Testing (测试验证), operates on them together.

## Follow a card through a template

Open the [board](/workflows/kanban-workbench/) and inspect the configured lanes. For example, a requirements employee confirms scope, a developer produces a change and a verification lane tests it in a [batch](/software-factory/batch-management/). Check each stage report for the result and the configured handoff for the next destination.

An operation on a shared batch can affect every member card. Inspect membership before you confirm. A successful conversation in development is only one record. The batch's test and merge records answer different questions.

## Keep people able to stop the flow

Respond to questions on the card. If a person takes over, automatic progress stops and the current state is kept. Hand the work back explicitly. Resuming a pause does not clear a takeover. [Agent handoff](/automate/agent-handoff/) compares this card-level handoff with a session continuation and an in-process subagent.

Orchestration does not grant tools or choose the runtime. The employee on the lane uses the grants and the runtime already configured. See [harness](/software-factory/harness/) and [task dispatch](/software-factory/dispatch/).
