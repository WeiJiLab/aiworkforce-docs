---
title: "Introduction"
description: "Send your first task as a team member or set up a shared workspace for your team."
last_verified: "2026-12-25"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
---

Most teams do not need to configure the whole platform before trying AI Workforce. Start with one piece of work you can review. If your workspace already has a ready employee, send it a task. If your team needs a shared place to manage code changes, set up a delivery board.

- **Team members** can [send a first task](#team-members-send-your-first-task) to an existing digital employee.
- **Administrators and team leads** can [create a team and workspace](#administrators-and-team-leads-create-a-team-and-workspace) for colleagues.

The first path ends with a checked answer in a conversation. The second prepares a shared workspace and an employee so a colleague can try the same task. To follow a code change from an Issue through testing, continue with [delivery board setup](/getting-started/first-software-factory/) after the workspace is ready.

## Team members: Send your first task

If you see **Welcome to the workspace**, select **Join a team**, find your team, and select **Request to join**. After the team lead approves your request, open the team workspace. If you already have access, continue below.

1. Open **New task** and select **Recipient** in the composer. Search by workspace or employee name. Choose a **digital employee** who works on requirements. Each employee has a specific role. For example, a requirements assistant turns requests into testable criteria.
2. Send this request.

   > Only admins can export reports for projects they manage. Write two acceptance criteria. Lin manages only project A. Can Lin export a report for project B after switching to it? What happens when a regular member opens a direct download link?

3. Check the reply in the conversation. Switching projects should not let Lin export reports from B. A regular member cannot download the report even with a direct link. If the answer only mentions hiding the button, ask “What if a member opens the link directly?”

**What if the recipient is Primary agent?** The primary agent is the default AI assistant in **New task**. It can answer questions directly or delegate work to a workspace employee. You can send it the example above or select an employee to [continue the conversation](/user-guide/agent-chat/) with that employee.

If you see **Primary agent not configured**, select **Choose employee** to switch recipients and keep your draft. If no employees are available, ask the workspace owner to assign one and grant permission to start conversations and send messages. Then select **Check recipients again**.

## Administrators and team leads: Create a team and workspace

A team groups the people who work together. A workspace holds project files, tasks, and digital employees. In this example, the Product Engineering team creates a Reports workspace and makes one employee available for a colleague’s first task.

1. Select **Create team** on the welcome screen or **New team** on the **Teams** page. Enter “Product Engineering” and submit. You become the team lead. If the team already exists, open its details.
2. In **Members**, select **Add member** to add existing users or review **Join requests**. Check the roster first because members receive full access by default when you create a team workspace.
3. Open the team’s **Workspaces** tab and select **+** (**Create team workspace**). Enter “Reports”, check that **Workspace owner** is set to Product Engineering, and select **Create and choose an employee**.
4. [Initialize a digital employee from a template](/getting-started/first-employee/). When the employee is ready, ask a colleague to open **New task**, find that employee, and send the example above.

If a colleague cannot find the workspace, check team membership and [workspace access](/administration/teams-access/). To track code changes together, [set up a delivery board](/getting-started/first-software-factory/).
