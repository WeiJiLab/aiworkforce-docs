---
title: "Manage delivery batches"
description: "Form a batch, recover a blocked task and check what changes when you replace a member."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Two fixes are ready to test together. A third still needs review. Use a batch segment on the [delivery board](/workflows/kanban-workbench/) to run the first two through shared stages while keeping the third out of this candidate.

## Form the candidate

1. Identify the lane immediately before the batch segment. Eligible cards have completed that lane, belong to no batch and are not paused.
2. Choose **Form a batch**. If the control is unavailable, check whether the segment already has an active batch or there are no eligible cards.
3. Select the two fixes and choose **Confirm batch**. Open the batch and verify both IDs and the first lane of the segment. Record the candidate revision with the test results.

## Choose the smallest recovery that fits

| Situation                      | Action and consequence                                                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| An employee asks a question    | Reply on the card or in its linked session. Check that execution resumes before sending another instruction.                        |
| A single run failed            | Read the lane report. If retry is offered, correct the cause and retry there. Check the original session for progress.              |
| One fix must be excluded       | Remove it. Remaining members restart at the beginning of the segment under a new revision. Removing the last member ends the batch. |
| The third fix is now required  | Adding a member restarts the entire segment in new sessions. Recheck evidence for the new combination.                              |
| Every stage needs to run again | Restart stops active sessions and reruns all lanes in the segment in new sessions.                                                  |

After a takeover, sending instructions in the original card session can resume the work. Check the current activity before you send.

## Close an abandoned candidate

Force close stops the batch sessions. Review the proposed destination for each member in the lane before the segment. After confirmation, verify the cards left the batch and the completed records are still available. Check external deployments separately. Closing a batch does not establish that a deployment was rolled back.

Before approving a replacement, match its member list and revision to the [verification evidence](/verify/evidence/). If a card still appears blocked, see [board troubleshooting](/getting-started/delivery-board-troubleshooting/).
