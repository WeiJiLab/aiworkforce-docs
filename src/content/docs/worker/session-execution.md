---
title: "Session execution location"
description: "Choose an online computer for a session and understand host permissions and offline behavior."
sidebar:
  label: Session execution location
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
---

Start a session for an employee you can run. Under **Execution location**, select the platform, an online computer you own, an execution pool, or an authorized external provider that the current task supports. A computer marked **update client** needs a newer device client. For a regular session, make the selection before sending the first message. See [My machines](/worker/my-machines/) and [Connect external agents](/integrations/external-agents/).

To let AI Workforce pick among your paired computers, choose an [execution pool](/worker/execution-pools/) before the first message in a regular chat.

## Check the working directory and permissions

Tool commands run as the operating-system user on the selected computer. The `--workspace` you approved sets the starting directory. The process can access files allowed by that user’s OS permissions. Only the session owner can invoke tools on a personal device, subject to workspace permissions and the session’s tool grant.

## Change the execution location

A regular session locks its execution location as soon as it starts. Start a new regular session to choose a different location. The owner of an eligible idle automation session can switch location between turns. The next turn uses the location you select, and switching back resumes that location’s runtime context. If a selected device or provider connection goes offline or is revoked, execution stays bound to the original target until you switch or start a new session. A preferred device setting applies as a choice in the picker.

An external provider may use a different account, model quota, or approval flow. Read the provider name, target, and risk notice before sending. Retrying an accepted task keeps its original target so that the platform can look up the same execution.
