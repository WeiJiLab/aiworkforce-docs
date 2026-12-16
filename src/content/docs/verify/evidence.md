---
title: "Review verification evidence"
description: "Keep observations, screenshots, recordings, and action receipts tied to the candidate and acceptance criteria."
sidebar:
  label: Evidence and decisions
last_verified: "2026-12-08"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Verification evidence explains why a reviewer should trust a result. It is different from the candidate itself and from the employee's final message. Keep enough context for another person to identify what ran, where it ran, and which acceptance criterion it covers.

## Minimum evidence

For each check, record:

- the criterion identifier and expected result
- the candidate revision or build identifier
- the target URL, simulator, app bundle, or authorized application window
- the Worker, execution location, user role, and test environment
- the actions performed and the fresh observation made afterward
- the result and the artifact or output that supports it
- checks that could not run

Do not treat a chat summary as proof when the check produced a structured result, screenshot, recording, log, or test output. Link the evidence that is available and keep credentials and unnecessary personal data out of the record.

## Screenshots, receipts, and recordings

Use each artifact for the question it can answer:

| Evidence                              | What it shows                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------ |
| Fresh observation                     | The current page, screen, UI tree, or state after an action                                |
| Screenshot                            | Visible state at one checkpoint; useful for layout, content, and failure review            |
| Action receipt                        | Whether the input was delivered and what postcondition evidence was available              |
| Recording                             | How a multi-step or transient flow unfolded over time                                      |
| Manifest and timeline                 | Recording identity, target, time offsets, tracks, media integrity, and artifact references |
| Console, network, log, or test output | Diagnostic detail for a failed state or a command-level check                              |

A receipt, screenshot, or recording can support a result without replacing the criterion. A click may be delivered while the UI remains wrong. A recording can show the sequence without proving that a required state persisted. Compare the observation with the expected outcome before calling the check successful.

## Record a supported session

Recording is optional and target-dependent. In an ordinary device session, first check the advertised recording capability. Call `start` before the first target interaction, use `status` to confirm capture where required, and call `stop` before the session ends. Read `result` to obtain the local manifest and recording references.

Session recordings can cover Browser Host pages, Android Emulator or iOS Simulator targets, and an authorized macOS application window when the deployed Worker advertises the corresponding backend. Chrome extension access to an existing tab does not currently advertise session recording. A board verification lane can expose a narrower tool set than a regular device session, so capture the evidence the lane actually provides.

Recordings and their `manifest.json`, `timeline.jsonl`, and media tracks stay in the Worker's private state directory unless a platform storage adapter explicitly receives them. The existence of local media is not a guarantee of cloud upload, retention, or playback.

See [Record a device session](/worker/#record-a-device-session) for the supported target table and prerequisites.

## Use precise outcomes

Use a result that distinguishes what the evidence proves:

| Result                 | Meaning                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| Verified               | A fresh observation matches the expected outcome for this criterion.                                |
| Failed                 | The observation does not match the criterion, or a required regression reproduces consistently.     |
| Blocked                | Permission, environment, target access, test data, or tooling prevented the check.                  |
| Unknown or not checked | No trustworthy postcondition exists, delivery is unconfirmed, or the criterion was outside the run. |

A blocked or unknown check is not a pass. If a step fails, preserve the expected behavior, actual behavior, reproduction steps, and available failure evidence so development can repair the right problem.

## Make the decision

After reviewing the criterion evidence, accept the change, return it for repair, or record a scoped waiver. A waiver names the skipped check, reason, affected scope, and remaining risk. "Continue" alone is not a waiver.

For a delivery card, use [business verification](/software-factory/business-verification/) to compare the candidate with the agreed outcome, then [review and release](/software-factory/review-release/) for the merge and release decision.

## Review a Capture replay

When a QA report includes a recording, check the run and target, then jump to the marked step. Compare the assertion with the observation immediately after the action. If the recording ends before the expected state appears, record that check as unverified. Keep the original report when comparing a repeat run on another Worker. See [browser setup](/verify/browser/).
