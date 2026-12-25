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

Use an existing Software Factory board to turn one Issue into a reviewed code change. By the end, the card will link the confirmed request, a code reference, the verification evidence, and your review decision.

## Before you start

Choose a small, reproducible Issue in a workspace that has:

- A delivery project and board, with permission for you to confirm and review a card.
- A [connected repository](/integrations/code-repositories/) and ready employees in the relevant lanes, with the required repository access.
- A test environment or pipeline for the checks you will run.

If you need to prepare a workspace, start with [delivery board setup](/getting-started/first-software-factory/). You can also [read the worked example](/recipes/issue-to-pr/) without a configured workspace.

## 1. Confirm the Issue on the delivery board

Open **Workspace issues** (空间事项) and choose **Create workbench draft** on the Issue. Select a project with a ready Requirements employee, then submit the drawer. Check the draft’s scope, acceptance criteria, and writable repositories. Answer any requirement-confirmation request on the card. See [Workspace issues](/user-guide/inbox-tasks/).

For example, submitting the project form with an empty name should display “Enter a project name.” Submitting it with a valid name should still create the project.

## 2. Follow implementation

Open **Workbench** (工作台) in the primary navigation. The board is at `/automations?tab=board-flow`. Select your project and open the confirmed card. Follow the development session dispatched by the lane and answer any questions or approval requests on the card.

The development lane records a pull request or another code reference, depending on the project's repository integration. Follow that reference to inspect the change.

## 3. Verify the change and record your decision

Open the verification results on the card. Check the diff against the agreed scope. For each acceptance criterion, confirm the result, the tested commit or candidate revision, and the environment. For the project form, check both empty and valid submissions.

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

Read [Issue to PR](/recipes/issue-to-pr/) for a worked example. Use [Automation](/getting-started/first-automation/) to collect recurring work before it reaches the board.
