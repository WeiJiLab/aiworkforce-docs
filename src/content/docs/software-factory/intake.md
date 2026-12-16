---
title: "Work intake and backlog"
description: "Turn an incoming request into a confirmed draft before any employee changes code."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Intake is how a request becomes a delivery draft. The backlog is the set of drafts and cards a team has not yet accepted into development. Collecting an item is not that acceptance. A feature brief follows [Requirements → card](/software-factory/requirements-to-card/) until the card is confirmed.

## Where requests enter

The **Workspace issues** list holds collected or imported requests. An automation can add items when **Collect tasks / issues** is configured and the run records a server receipt. A chat summary is not a saved Issue. Items can also be routed into a workbench project, where they become drafts. See [Workspace issues](/user-guide/inbox-tasks/) for how to review and route items.

Review the draft’s scope, acceptance criteria, and allowed repositories. When the board asks for a human decision, answer it on the card. A standard board with intake orchestration enabled can dispatch a clarified (`READY`) card to Development automatically. Check that configuration before routing a draft that needs mandatory review. See [human approval](/user-guide/human-approval/).

## Keep the backlog inspectable

Each item should show its source and its review state. A stable source identity matters when the same source is checked again. An earlier successful collection does not prove the current run updated the item. Items that are not software work stay in the inbox. Do not move them onto a board to make the backlog look complete.

[Requirements writing](/learn/requirements-writing/) is the method for the criteria themselves. [Projects](/user-guide/projects/) is the workbench configuration those cards depend on. The next step after a ready card is [task dispatch](/software-factory/dispatch/).
