---
title: "Connect external agents"
description: "Connect Codex, Cursor Cloud, or T3 Code and keep each provider's authorization and execution boundary visible."
audience:
  - user
  - developer
product_area: integrations
last_verified: "2026-12-30"
sidebar:
  label: External agents
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-30"
---

External agents are providers that run work outside the platform model loop. Open **Personal settings → Connections → External agents** to enable a connection, review its status, and revoke access.

Each connection direction has its own switch. Enabling an inbound client such as **T3 Code → Platform** does not enable an outbound provider such as **Platform → T3 Code**.

## Choose a connection

| Connection                  | Where work runs                                                                     | When to use it                                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Worker with platform models | Commands run on a paired computer. The platform calls the employee's model channel. | Use a private checkout, internal service, local app, or attached device. See [Self-hosted Worker overview](/worker/). |
| Codex CLI or Codex Desktop  | The selected computer runs the local Codex account and keeps its thread.            | Use a local Codex login and its model quota for a task that needs the paired computer.                                |
| Cursor Cloud                | Cursor Cloud runs the task against a selected My Machines repository.               | Use Cursor's cloud agent for a personal repository and accept its file changes and quota use.                         |
| Platform → T3 Code          | The platform starts and observes a T3 Code thread through its MCP connection.       | Use a T3 project without installing a Worker.                                                                         |
| T3 Code → Platform          | T3 Code opens a conversation with a selected AI Workforce employee.                 | Use T3 Code as a client for an employee that already has platform permissions.                                        |

The execution picker shows only connections you have enabled and authorized. Review the provider, device or project, and working directory before you send a task.

## Connect Codex on a paired computer

1. Open **Personal settings → Connections → External agents** and enable the Codex connection you need.
2. In **Device connections**, choose **Connect a computer** and select **Use local Codex CLI** or **Use platform model**. Use the generated command on the computer you want to authorize. See [My machines](/worker/my-machines/) for the approval flow.
3. Confirm the computer, directory, Codex account, and cost warning in the browser and terminal.
4. In a supported chat or task, open **Execution location** and select the device marked for Codex. A regular Worker selection still uses the employee's configured platform model.

Codex CLI keeps the process, account, thread, and model calls on the paired computer. Project content may reach the model service configured for that Codex account. Cancel or retry from the same provider entry so the platform can look up the original execution.

## Connect Cursor Cloud

1. Enable **Cursor Cloud** under **External agents** and save the personal API key.
2. Complete the account and agent check. The platform stores the key in encrypted personal settings. It does not send the key to a Worker or put it in a command.
3. In Space Bot, open **Execution location** and select an authorized My Machines repository.
4. Review the account, machine, directory, repository, and model before sending the task.

Use a repository URL without credentials. Cursor Cloud may edit files and consume quota. Replacing or revoking the connection invalidates earlier bindings, so handle unfinished tasks first.

## Connect Platform to T3 Code

1. In T3 Code, open **Settings → Sharing & access**, enable T3 Connect, and copy the MCP URL for the project.
2. In **External agents**, enable **Platform → T3 Code**, paste the URL, and complete the T3 authorization.
3. Choose the project to associate with this connection. Each user keeps one active project for this direction.
4. From the primary session, list the available T3 threads before starting work. Launches, follow-ups, model changes, and cancellations require a confirmation in the Platform session. Handle T3 approvals in T3 Code.

This route does not require a Worker. T3 Code runs the agent and uses the model account configured in T3. Read-only authorization can list projects, threads, and models. Execution authorization can change files and use model quota.

## Connect T3 Code to an AI Workforce employee

1. Enable **T3 Code → Platform** under **External agents**.
2. Select a workspace and a ready employee with execution permission. Generate a pairing link.
3. Select **Open in T3 Code**. If the application does not open, copy the link into **T3 Code → Settings → Environments → Add environment**.
4. Confirm the platform address and wait for the connection to show as authorized. Create a thread in that T3 environment and send a message to the selected employee.

The link is a one-time credential and expires after 10 minutes. Keep it private. The employee uses its existing platform permissions and execution policy. This pairing does not grant T3 direct access to a local Worker.

For a second computer that needs to inspect the same project, create a **Read only** peer link from the T3 connection. Select which existing or future employee conversations that peer may read. The peer link does not grant write access or new employee execution.

## Review access and failures

| Situation                                       | What to do                                                                                                                    |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| A provider is missing from the execution picker | Enable its connection and finish authorization. Refresh the picker after changing settings.                                   |
| A device or project is unavailable              | Check the device status, working directory, provider account, and connection revision. Select the target again if it changed. |
| A task needs approval                           | Complete the approval in the provider's own application, then query the same execution again.                                 |
| A provider connection was replaced or revoked   | Treat old bindings as expired. Handle the running task in the provider before reconnecting.                                   |
| A result is unclear after a disconnect          | Keep the original operation and execution identifiers. Check status before retrying so you do not create a duplicate task.    |

External providers can change files and consume their own quota. Use the explicit risk text in the settings and execution picker when deciding which connection to use.

## Related guides

- [Self-hosted Worker overview](/worker/)
- [My machines](/worker/my-machines/)
- [Session execution location](/worker/session-execution/)
- [Device Executor CLI](/integrations/cli/)
- [Configure model channels](/models/channels/)
