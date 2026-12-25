---
title: "Initialize a digital employee"
description: "Add a digital employee to a workspace from a published template, wait for it to be ready, and try a sample request."
last_verified: "2026-12-25"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
---

Check the employees in your workspace first. If a requirements assistant is ready, [assign it a task](/user-guide/agent-chat/). Follow these steps only when your team needs another employee.

## 1. Choose a template in the workspace

If you just selected **Create and choose an employee**, you can pick a template now. In an existing workspace, open workspace management, go to **Digital employee**, and select **+** (**Add digital employee**). If you need a workspace, [set up your team and workspace](/getting-started/introduction/#administrators-and-team-leads-create-a-team-and-workspace) first.

The template defines the employee’s responsibilities. To draft acceptance criteria for report exports, choose a template that covers requirements analysis. Enter an **Employee name** such as “Reports assistant”, check the workspace, skills, and tools, then submit.

- If you cannot add an employee, ask [your team lead or someone with employee management permissions](/administration/teams-access/) to add one.
- If no template fits, ask an FDE user or system administrator to [publish a template](/build/publishing/).

## 2. Wait for initialization

The platform prepares the execution environment and loads the employee’s skills and tools. The name may appear in the list while initialization is still in progress. When you see “Reports assistant is ready”, select **Start session**.

If you see “Summoning did not finish”, check the error, resolve it, and select **Retry**. Choosing **Previous** to edit and resubmit creates another employee and keeps the one that failed.

## 3. Try a sample requirement

Send the following message. You can run this example without connecting a repository.

> Only project admins can export reports for the current project. Each export must log who performed it and when.
>
> Write two testable acceptance criteria, one for who can export and one for the log contents. List one question the product manager still needs to answer.

Check that the reply specifies an admin of the current project and includes both the user and time in the log. If the employee says to keep logs for 90 days, follow up in the same conversation. Ask “Where does the requirement specify 90 days? Please list the retention period as an open question if the text doesn’t specify it.”

Next, [follow the session](/user-guide/sessions-planning/) or [connect to the workspace with MCP](/getting-started/mcp/) from Qoder IDE or Cursor.
