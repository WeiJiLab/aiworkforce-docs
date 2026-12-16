---
title: "Track execution progress"
description: "Check session status, follow an execution plan, and see what tools the digital employee used."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

A session connects your request, the employee’s execution, and the resulting files. After you send a task, use the session status, execution plan, and tool activity to see what has happened and whether the employee needs your input.

## Check session status

The interface distinguishes working, waiting for attention, failed, and interrupted sessions. An idle conversation is not evidence that every business requirement has been satisfied. Automation and delegated sessions may be available as execution records rather than editable conversations.

## Choose an execution boundary

Check the composer before sending a task. Claude Code and Codex present three choices.

| Mode             | When you will be asked                                                     |
| ---------------- | -------------------------------------------------------------------------- |
| Ask for approval | The employee asks before an action that requires additional authorization. |
| Approve for me   | The runtime reviews requests and can still ask you for a decision.         |
| Full access      | Operations within platform permissions run without individual approval.    |

Older sessions can retain Plan mode or Accept edits until you change the choice. Full access does not grant a missing repository or device permission. Commands on a connected device run as its operating-system user. The working directory alone does not isolate those commands.

## Follow plans and tool actions

When the runtime reports a plan, **View execution plan** appears. Open it to inspect pending, active, completed, or failed steps. A plan is not shown for every response, and a completed step is a progress signal rather than independent verification.

When an authorization request appears, read the tool name and input preview before allowing or rejecting it. A read-only or expired interaction cannot be answered there. See [Human approval](/user-guide/human-approval/). Use the session's Debug mode when you need the underlying event chronology or tool results.

## Clear a conversation

**Clear context** is in the composer of an editable main-agent session that uses cloud execution. It resets messages and model context, cancels the current turn, and clears unhandled queued messages. Workspace files and existing work orders are retained.

When the work is ready to check, see [Review results and artifacts](/user-guide/artifacts-evidence/). For execution problems, see [troubleshooting](/resources/troubleshooting/).
