---
title: "Configure model channels"
description: "Choose a channel for a workspace or employee and trace which connection a session can use."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

A channel connects a runtime to a model service. Its model aliases appear in the picker. For example, two employees can use the same workspace API channel while a third uses a separate account for its runtime.

## Set up the shared connection

1. Ask an administrator to create a system API channel under **Model channels**. Choose the service and protocol, supply the connection details in the form, and check the model mappings before saving.
2. Grant access to the people who will use it. Administrators also need a grant to use a system channel. A personal channel is available only to its owner.
3. Open the workspace channel settings and select one compatible API channel. Confirm the change. Check the effective source on an employee that has no binding of its own.
4. Open a new employee session. Check the runtime and [available models](/models/overview/), then send a short prompt that needs no tools. Check the reply before assigning work.

## Give one employee a different channel

Open the employee’s channel settings. Select a compatible API channel or an account for its runtime, such as Claude Code or Codex. Confirm the replacement and check the effective source again. The employee inherits the workspace choice only when its own binding is empty. The primary agent uses a separate per-user API binding.

## Diagnose a missing model

| Symptom                                        | Check                                                                                                                        |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| A colleague sees a channel you cannot select   | Confirm ownership, your system channel grant and runtime compatibility.                                                      |
| An employee still shows an unavailable channel | Check for a disabled channel or revoked access. Restore access, explicitly rebind, or clear the employee binding to inherit. |
| A channel works but a model is missing         | Check the saved aliases for that channel and the runtime selected in the composer.                                           |

A model preference cannot grant channel access. If a request fails, review the error and any completed tool actions before retrying in [the conversation](/user-guide/agent-chat/).
