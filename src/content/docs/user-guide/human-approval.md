---
title: "Human approval"
description: "Decide when a person must confirm scope, take over execution, or accept a result before anyone acts on it."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

When an employee asks a question, open the request in its session and check what decision it needs. For a tool permission request, review the tool and its inputs before allowing or denying the action. When accepting a finished task, compare the output with the criteria you agreed on.

## Where a person decides

| Moment              | What you confirm                                     | What confirmation does not do               |
| ------------------- | ---------------------------------------------------- | ------------------------------------------- |
| Issue review        | The item is real and worth a next step               | Start coding or approve a repository        |
| Task draft          | Scope, acceptance criteria, and allowed repositories | Grant missing credentials or fix a pipeline |
| In-session question | A clarification the employee asked for               | Silently widen the task                     |
| Takeover            | You are doing the next step yourself                 | Clear itself when a pause resumes           |
| Review              | The artifact or change meets the criteria you named  | Prove an unrun test passed                  |

A collected inbox item is not approval. A fluent answer is not approval. When deciding whether to accept a result, check the output and its supporting evidence. See [Review results and artifacts](/user-guide/artifacts-evidence/).

## Take over and hand back

On a delivery card, taking over stops automatic progress and keeps the current state. Record what you changed. Sending a message in the original card session can also resume execution. Hand the work back through the recovery action when the lane should continue. Resuming a pause does not clear a takeover. Ending follow-up on a pull request does not close the external pull request.

For an automation, a manual run of a paused Job does not re-enable its triggers. If a run is waiting on a person, resolve that decision before retrying. See [approvals and notifications](/automate/approvals/).

## Keep the decision specific

Name the decision, the scope, and the evidence. "Approve the stated requirements for the frontend repository only" is a decision. "Looks good" is not. If you waive a check, name the check, the reason, the scope, and the remaining risk.
