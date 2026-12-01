---
title: "Troubleshooting"
description: "Locate a failure, collect useful session evidence, and report a reproducible issue without exposing credentials."
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-18"
---

Find the symptom that matches what you see. Start with the first check, then open the guide for that case.

<span id="locate-the-failing-layer"></span>

## Troubleshoot by symptom

| What you see                                          | First check                                                                                         | Guide                                                                       |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| A delivery card stopped moving                        | Open the card and check its current step and any unanswered request.                                | [Unblock a delivery card](/getting-started/delivery-board-troubleshooting/) |
| A scheduled Job did not run, or its result is missing | Open the Job’s run history. Look for a run at the expected time, then check its session and output. | [Inspect runs and recover results](/automate/runs-recovery/)                |
| Tools will not run on my computer                     | Check whether the paired worker is online and whether the session uses that machine.                | [Troubleshoot a self-hosted worker](/worker/troubleshooting/)               |
| I cannot open a workspace or perform an action        | Check the current account’s membership and grant for that workspace.                                | [Team and workspace access](/administration/teams-access/)                  |
| An employee will not start                            | Read the initialization state and error in the workspace employee list.                             | [Check employee setup](/getting-started/first-employee/)                    |
| The selected model is unavailable                     | Check the models listed for this employee and runtime.                                              | [Model selection](/models/overview/)                                        |
| A tool or external source is unavailable              | Check the connection, the employee’s grant, and permissions in the external service.                | [Employee tools and connectors](/integrations/employee-tools/)              |
| An answer is incomplete or incorrect                  | Compare the inputs and the actual output with the task’s acceptance criteria.                       | [Review results and artifacts](/user-guide/artifacts-evidence/)             |

Do not repeatedly create employees or submit an action while its outcome is unknown. First check whether an existing session or automation run already performed the work.

## Inspect a session

Open the original session and read the visible error and state. A session waiting for a user response may need an authorization decision or additional information rather than a restart.

Use **View execution plan** when present to find the blocked step. Open the session actions and Debug mode for the event chronology, tool input previews, and returned errors. Where execution tracing is available, select the relevant run and inspect its events or export the trace/error report.

Check the actual artifact or file change before retrying an action that can modify data. Interrupted execution can still have produced files or external effects.

## Prepare a useful report

Include:

- A short title and the expected versus observed behavior.
- The time and timezone, deployment address, and minimal reproduction steps.
- The original session URL and relevant workspace/employee identifiers.
- The automation run, delivery card, trace, or request identifier if that interface supplies one.
- The selected model, runtime or device, permission mode, and a redacted error excerpt.

Identifiers belong to different objects. A business request ID is not an HTTP trace identifier or an inbox issue ID. Preserve the identifier's label and source instead of renaming everything to a request ID.

## Escalate and verify

Send the report through the support route agreed for your deployment. Administrators can correlate it with backend logs and monitoring around the supplied time. Remove credentials, authorization headers, personal documents, and unrelated source contents before sharing a report.

After a fix, repeat the minimal reproduction, verify the output, and record the successful session or run. Keep the original failure evidence so the resolution can be reviewed.

See [configuration](/administration/configuration/), [self-host](/deployment/self-host/), [usage analytics](/administration/analytics/), and [support and updates](/resources/releases-support/).
