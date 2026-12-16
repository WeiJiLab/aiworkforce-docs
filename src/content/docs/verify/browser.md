---
title: "Verify in a browser"
description: "Choose Worker Browser Host or an explicitly authorized Chrome tab for a browser verification session."
sidebar:
  label: Browser verification
last_verified: "2026-12-08"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

A browser verification session needs a reachable target and an explicit authorization boundary. AI Workforce provides two Worker paths: an isolated browser owned by the Worker, and a Chrome tab selected and approved by the user.

Choose the path before writing the verification steps. They reach the application in different browser contexts and offer different evidence capabilities.

## Worker Browser Host

Use Browser Host when the Worker should open the candidate itself. This is the preferred path for preview deployments, repeatable test flows, and internal applications that are reachable only from the paired computer's network.

The Worker needs Browser Host and its Chromium runtime installed. Select the online Worker under **Execution location** before sending the first message in an employee session. Give the employee the approved origin, role, test data, and observable acceptance criteria. Then have the employee:

1. Open the target URL.
2. Observe the page state and resolve the intended element.
3. Perform the agreed action.
4. Observe the page again and compare the result with the criterion.

Browser Host isolates each agent's browser context from the user's Chrome profile. It can record pages created and owned by that Browser Host session when the recording backend is installed. Start recording before the target page is opened so the beginning of the flow is captured.

See [My machines](/worker/my-machines/) and [Session execution location](/worker/session-execution/) for pairing and device selection.

## Chrome extension

Use the AiWorkforce Chrome extension when verification depends on an existing browser session, such as a user's SSO login or a page already open in Chrome. Chrome and the Worker must run on the same macOS or Linux machine under the same operating-system user.

The Worker receives access to the tabs you select for the current turn.

1. Install the extension and register the Native Messaging Host for that Worker.
2. In the Platform employee session, select that Worker. Use `@` or the Chrome button in the composer to choose the tabs to authorize.
3. Send the message. Platform connects the Worker for that turn, and the employee can observe, find, read, or click elements in the approved documents.
4. Use **Revoke control of [tab title]** in the composer to stop new browser actions. Finishing or cancelling the execution closes the connection.

Navigation or reloads can require a fresh observation and new authorization. The extension does not read cookies, storage, password values, or current form values when attaching a page to a chat message.

The Chrome tab connector is an interaction path. It currently does not expose session recording for the user-selected tab. Use Browser Host when a browser recording is a required artifact, and state that limitation in the verification brief instead of treating the two paths as interchangeable.

## Choose the browser path

| Requirement                                         | Browser Host                                           | Chrome extension                                    |
| --------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| Open a candidate from a URL                         | Yes                                                    | Select a tab already open in Chrome                 |
| Use the user's existing login state                 | Not by default                                         | Use an explicitly approved tab                      |
| Access a private preview through the paired machine | Yes, if the Worker can reach it                        | Yes, if Chrome can reach it and the tab is approved |
| Record the browser interaction                      | Available when the Worker advertises browser recording | Not currently exposed by the tab connector          |
| Re-run from an isolated context                     | Yes                                                    | No, the selected user session is intentional        |

## Keep the run reviewable

Write the target URL or page, candidate revision, user role, test data, ordered checks, and required evidence on the task. Use credentials from the configured execution environment rather than copying them into the card or chat.

After navigation, page changes, or a failed delivery, observe again before using an element reference. When the employee cannot verify the postcondition, record the check as blocked or unknown instead of inferring success from the click receipt.

Continue with [verification evidence](/verify/evidence/) or the [web application delivery](/software-factory/scenarios/web-application-delivery/) path.

## Record a QA workbench run

For a workbench that requests an isolated browser recording, choose a Worker marked **Extension-free capture**. Review the target URL in the draft and send. This browser starts separately from your personal Chrome profile. If the site depends on an existing sign-in, choose the authorized tab path separately.

Open the report and compare each assertion with the [retained evidence](/verify/evidence/). If no eligible Worker appears, check its connection and advertised recording capabilities. App developers can [declare the recording request](/developer/plugin-app-api/#request-a-worker-recording).
