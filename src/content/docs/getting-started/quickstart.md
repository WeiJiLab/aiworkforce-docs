---
title: "Deliver your first Issue on an existing board"
description: "Take an Issue through an existing delivery board and review the code change and its verification evidence."
prev: false
next: false
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
---

An Issue becomes useful delivery work only after the team agrees on its scope and can check the result. This guide follows one small Issue through an existing board. You will confirm the request, review the change, and make sure the evidence covers the revision you are asked to accept.

## Before you start

Choose a small Issue with a result your team can check. The workspace needs:

- A delivery project and board, with permission for you to confirm and review a card.
- A [connected repository](/integrations/code-repositories/) and ready employees in the relevant lanes, with the required repository access.
- A test environment or pipeline for the checks you will run.

If you need to prepare a workspace, start with [delivery board setup](/getting-started/first-software-factory/). You can also [read the worked example](/recipes/issue-to-pr/) without a configured workspace.

## 1. Confirm the Issue on the delivery board

Open **Workspace issues** (空间事项) and choose **Create workbench draft** on the Issue. Select a project with a ready Requirements employee, then submit the drawer. Review the draft’s scope, acceptance criteria, and writable repositories. If the employee asks for confirmation, answer on the card before implementation begins. See [Workspace issues](/user-guide/inbox-tasks/).

## 2. Follow implementation

Open **Workbench** (工作台) in the primary navigation. The board is at `/automations?tab=board-flow`. Select your project and open the confirmed card. Follow the development session dispatched by the lane and answer any questions or approval requests on the card.

The development lane records a pull request or another code reference, depending on the project's repository integration. Follow that reference to inspect the change.

## 3. Verify the change and record your decision

Open the verification results on the card. Compare the change with the agreed scope. For each acceptance criterion, check the result, the tested revision, and the environment. The evidence should describe the change you are reviewing, not an earlier version.

If a check fails, return the work with the failed criterion and its evidence. Recheck the new revision after the fix. Record your review decision on the card with the supporting evidence. Merge and release follow your project's configured [review and release process](/software-factory/review-release/).

## Try it: Is this fix ready to merge?

<div class="intro-review">

**Delivery card · Check the project name**

The team confirmed one acceptance criterion. Submitting an empty project name should display the required field message. A digital employee submitted a fix. You decide whether it is ready to merge.

| Card record       | Evidence                            |
| ----------------- | ----------------------------------- |
| Revision to merge | `b72e`                              |
| Last verification | `a19c` · Required field test passed |

**What would you do with this card?**

<details name="intro-review-choice">
<summary>Accept the change for merge</summary>

Check the revisions again. The test passed on `a19c`. The proposed change is at `b72e`. Accepting now would leave the card without evidence for the revision you reviewed. Try the other decision.

</details>
<details name="intro-review-choice">
<summary>Ask the employee to verify the proposed revision</summary>

The employee reruns the test on `b72e` and attaches the result to the card. The form shows the expected message for an empty name. You can now check the result against the criterion, record your acceptance, and follow the team's merge process.

</details>
</div>

## Next steps

If the card stops progressing, use [Troubleshoot a blocked delivery card](/getting-started/delivery-board-troubleshooting/) to find the next action.

Read [Issue to PR](/recipes/issue-to-pr/) for a worked example. To collect recurring work before it reaches the board, see [Follow the first run on a delivery board](/getting-started/first-automation/).
