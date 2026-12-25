---
title: "Set up your team’s first delivery board"
description: "Connect a test repository, assign ready employees, and prepare the board to verify its first change."
prev: false
next: false
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-25"
---

A delivery board is useful when the team needs to move a code change through agreed stages and keep its review evidence together. For a first run, keep the path small:

```text
Test repository → confirmed request → code change → verification result
```

You do not need to connect messaging or an external issue tracker to try this path. Add those sources after the board can handle one change. If your board is already ready, go straight to the [quickstart](/getting-started/quickstart/).

## What you need for the first run

- A workspace where you can create a delivery board and manage repository and employee access.
- An approved test repository and a way to verify a change.
- A published collaboration template with requirements, development, and verification stages.
- A ready employee for each required lane. If you need to add one, follow [initialize a digital employee](/getting-started/first-employee/).

Ask a system administrator to publish a missing collaboration template. If you cannot assign employees or grant repository access, ask your team lead or a workspace administrator.

## 1. Connect a test repository

Open **Repositories**. Select **Manage repository connections** and choose a connection for the repository’s provider and instance, or create one with an approved workspace credential. Select **Add repository**, then check the clone URL and default branch.

The supported hosts include [GitHub](/integrations/github/), [GitLab](/integrations/gitlab/), and [Yunxiao Codeup](/integrations/yunxiao/). See [Code repositories](/integrations/code-repositories/) for shared rules about credentials, instances, and access.

Give the Development employee access to the approved repository. Check access for other lane employees only when their work needs the repository. A workspace connection does not grant every employee access automatically. Before asking an employee to change code, use a small read task to confirm that it can open the repository. If the employee must create a GitHub pull request, its allowed actions must include branch and pull request creation.

## 2. Create the board and assign employees

Choose where commands will run before creating the board. The platform keeps the conversation, model loop, and authorization. The employee runs commands in its configured environment. Creating a card does not create a virtual machine or preview URL.

| Execution location   | Choose it when                                                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Platform-hosted      | The deployment already runs employees and has access to the repository connection.                                                     |
| Self-hosted platform | The repository and tools must stay on infrastructure your team operates. See [Self-host](/deployment/self-host/).                      |
| Authorized device    | Commands must run on a paired macOS or Linux computer in an approved working directory. See [Device Executor CLI](/integrations/cli/). |

For more detail, see [Runtime management](/deployment/runtime-environments/) and [Development environments](/software-factory/environments/).

1. Open **Workbench** (工作台), select the workspace, and choose **New delivery project**. The **Create board** wizard opens.
2. Select a published template and name the board. Review the lane order.
3. Assign a ready employee to every required lane. Requirements clarifies the request, Development implements a confirmed card, and Testing records results. Production work depends on the repository and deployment integrations your team has configured.
4. Review the tools and skills selected by the template. For the first run, leave external board and work item sources unconfigured if you do not need them.
5. Review the assignments and repository access, then select **Create board**. After initialization succeeds, select **Open board**. If a module fails, retry that module or return to configuration to correct its inputs.

The wizard marks that the board activates after creation. Check the lane assignments and repository grants before selecting **Create board**, because configured automations can run when their trigger conditions are met. Use a test workspace and repository for the first run.

## 3. Check how the change will be verified

In **Board settings**, confirm that the project uses the test repository. Open **Lane configuration** and check the execution identity for every required lane. Use **Lane flow** to review employee assignments and saved automations.

Decide where the team will check the change. If you use an automated pipeline, connect the project’s test workflow and the test environment it runs against. A connected GitHub repository can use a GitHub Actions workflow as a project pipeline. See [CI/CD integration](/software-factory/cicd/) and [GitHub](/integrations/github/). If automated checks are unavailable, record which checks did not run and what you observed. The standard test gate still requires its configured passing result. See [Quality gates](/software-factory/quality-gates/).

## Add other sources when you need them

Messaging and external work item sources are optional for the first change. A connected messaging channel can reach the primary employee, but a message does not create a delivery card. Learn how a report becomes work in [Signal to card](/software-factory/signal-to-card/).

GitHub and Yunxiao issues can be imported from a repository or project. Jira and Linear appear in the import dialog after an administrator connects them. An import creates an inbox item. It does not start an employee session or write status back to the tracker. For recurring GitHub issue events, see [Issue automation](/workflows/issue-automation/).

## You are ready when

- The board opens and every required lane has a ready employee.
- The Development employee can read the test repository.
- You know where to find the result for at least one acceptance criterion.

Choose a small Issue and [deliver it on the board](/getting-started/quickstart/).
