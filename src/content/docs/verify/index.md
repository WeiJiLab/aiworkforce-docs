---
title: "Verify with a Worker"
description: "Exercise a running application on a machine you manage and return reviewable evidence for an acceptance decision."
sidebar:
  label: Verify overview
last_verified: "2026-12-08"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-08"
---

Use a self-hosted Worker when a criterion must be checked in a running browser, mobile simulator, or native application. AI Workforce keeps the requirement, session, evidence, and decision on the delivery path. The Worker gives the employee controlled access to the selected target on a machine you manage.

Verification is more than sending input. After each meaningful action, observe the target again and compare the resulting state with the confirmed criterion. A successful action receipt only shows that the action was delivered. It does not prove that the expected business state was reached.

## Verification loop

1. Name the candidate revision, target environment, user role, and acceptance criterion.
2. Select the Worker and tool path that can reach the target.
3. Observe the current state before interacting with it.
4. Perform the agreed action and obtain a fresh observation.
5. Save the screenshot, recording reference, action receipt, diagnostic output, or other evidence the check produced.
6. Mark each criterion verified, failed, blocked, or not checked, then let a person make the acceptance or release decision.

Keep the check bounded. Put allowed actions, test data, destructive boundaries, and stop conditions in the verification brief rather than relying on the employee to infer them.

## Choose a target

| Target                            | Use it for                                                                                         | Execution path                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Isolated Chromium                 | Preview deployments, repeatable browser flows, and internal applications reachable from the Worker | [Browser Host](/verify/browser/#worker-browser-host)                      |
| An existing Chrome tab            | A logged-in session, SSO context, or a page the user wants to authorize for one turn               | [Chrome extension](/verify/browser/#chrome-extension)                     |
| Android Emulator or iOS Simulator | Mobile UI, device state, screenshots, and supported interactions                                   | [Mobile automation](/worker/mobile/)                                      |
| A macOS application window        | Authorized native-app checks with Computer Use                                                     | [Desktop app delivery](/software-factory/scenarios/desktop-app-delivery/) |

The same employee session can be associated with different execution locations, but the available tools depend on the selected device, deployed Worker build, permissions, and session allowlist. A capability is usable only when the session actually advertises it.

## Recording is evidence, not acceptance

A recorder captures what happened during a supported target interaction. Start it before the first action, stop it when the flow is complete, and retain the returned manifest with the candidate and criterion. Recordings help review transient states and failed multi-step flows. They do not replace the expected result, fresh observations, or a human decision.

Browser Host recording covers pages owned by the employee's Browser Host session. The Chrome extension path currently authorizes operations on an existing user-selected tab; it does not by itself advertise a recording capability. Board verification sessions can also expose a narrower tool allowlist than ordinary device sessions.

Continue with [browser verification](/verify/browser/) and [review verification evidence](/verify/evidence/). For the delivery decision, use [business verification](/software-factory/business-verification/).
