---
title: "Kanban automation workbench"
description: "Configure delivery stages, follow card status and inspect the evidence for each handoff."
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Open the delivery workbench and select a project and board. Find a card by its lane, then check its status to decide what to do next.

## What it is

A **lane** represents a stage. A **card** carries the work and its execution status. Open its execution records to find the session, pipeline run, report, files and decisions for that stage.

The board is the work-management surface. The workflow is the lane rules. Automation starts and continues that work. The employee executes it.

## When to use it

Use the board when several engineering items must move through the same lanes, sometimes as a batch, and you need each item's run and acceptance evidence. Use a single [automation Job](/automate/fundamentals/) when the work is one bounded task and should not become a delivery card.

## Choose a handoff template

When creating a board, select a published board template to reuse its lane configuration, or choose **No template** to configure the board yourself. For work on an existing board, copy just the outline that fits the next handoff into the session, card, or review record. Each guide uses the same filtered CSV export issue as an example.

| What you have now                       | What you need to hand over                                            | Copy this template                                                                            |
| --------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| A report that still needs investigation | Reproduction evidence and a decision on whether to follow up          | [Signal investigation](/software-factory/signal-to-card/#template-for-a-signal-investigation) |
| A request whose scope is still open     | A card with a target repository and observable acceptance criteria    | [Requirements card](/software-factory/requirements-to-card/#template-for-a-requirements-card) |
| A card ready for development            | A reviewable change, its exact commit, and check results              | [Development handoff](/software-factory/card-to-pr/#template-for-a-development-handoff)       |
| A batch with a candidate to review      | A decision on that revision and separate merge and deployment records | [Merge decision](/software-factory/pr-to-merge/#template-for-a-merge-decision)                |

## How it works

A template might move a card from requirements to development, verification and release. Check each lane’s configured employee, automation and handoff conditions. Renaming a lane does not change its executor.

| Card status           | Next check                                                          |
| --------------------- | ------------------------------------------------------------------- |
| Waiting               | Check capacity, lane gates and batch eligibility.                   |
| Running               | Open the current execution record and inspect progress.             |
| Needs human attention | Read the question or approval request and reply once.               |
| Completed             | Check the stage result and the next handoff.                        |
| Failed                | Review the report and the configured failure route before retrying. |
| Paused                | Check why someone paused the card before resuming it.               |

A lane can process cards separately or share work in a batch. Check [batch membership and restart effects](/software-factory/batch-management/) before changing a shared run.

## How to configure it

1. Create the workbench project and board. Connect repositories and any pipeline the test or release lanes should call. A card does not create those resources.
2. Put ready employees on the lanes. Authorize those employees for the repositories they may change. A workspace repository connection is not that grant.
3. Open the lane flow to edit its automation or pipeline. For multiple executors, map the inputs and outputs in the [workflow builder](/automate/workflow-builder/).
4. Review what marks a draft as ready. The standard intake orchestration dispatches clarified cards to Development when enabled. Check the card scope, acceptance criteria, and allowed repositories. An approval on the card does not grant repository credentials.
5. Watch the card's session, test record, and decision. Take over to stop automatic progress. Hand the work back explicitly. Resuming a pause does not clear a takeover.

Code executors on a lane are named platform capabilities, such as test admit, release advance, and batch move. They are not arbitrary code from configuration.

## A practical card

On an enabled standard board, the intake orchestration moves clarified cards to Development and dispatches the development employee. Check the resulting session, code reference, and test evidence on the card. Answer questions, return failed work for repair, and respond to merge or production approval requests when the batch policy calls for them.

The standard flow closes a successfully merged batch. Check the separate production result and cleanup record on the member cards. See [release governance](/software-factory/release-governance/).

## When a card is blocked

| State                    | What to do                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Waiting on a person      | Answer the card. The run can sit in awaiting-human without holding a slot.               |
| Test failed              | Read the test record. Return the work. Do not edit the column and call it fixed.         |
| Taken over               | Check the original session before handing back or sending instructions that resume work. |
| Missing repository grant | Authorize the lane employee. A longer prompt does not add the grant.                     |
| Pipeline paused          | Fix the mapping the editor reported, save, then resume.                                  |

## Related guides

- [Software Factory](/software-factory/overview/)
- [Work intake](/software-factory/intake/), [dispatch](/software-factory/dispatch/), and [orchestration](/software-factory/orchestration/)
- [Evidence](/software-factory/evidence/) and [runs and recovery](/automate/runs-recovery/)
- [Workflow concepts](/workflows/concepts/)
