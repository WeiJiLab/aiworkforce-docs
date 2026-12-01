---
title: "Expert workbench overview"
description: "Find, open, and pin workspace apps, and discuss their contents with a digital employee."
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-27"
---

Open **Custom workbenches** in your workspace to find apps supplied by employee plugins and configured MCP workbenches. For example, to read a specification, search for a viewer by document type or by the employee who provides it.

## Find and open a workbench

1. Search by workbench name, source, or employee. If two apps share a name, check the source and provider in the results.
2. Choose **Open workbench** on the matching row. The app determines which data you see and which actions you can take.
3. Pin a workbench you use often to open it directly from the sidebar next time.

If the directory says “No workbenches in this workspace,” check that the workspace has an enabled employee plugin that supplies a workbench or a configured MCP workbench. If it reports an access error, contact the workspace administrator.

## Discuss an app with an employee

Some apps let you carry selected material into an employee message draft. Check the employee, the material, and your question before sending. If a hosted MCP workbench offers **Chat employee**, select an employee and open the discussion. After sending, follow the reply and execution progress in the employee session. [Track execution progress](/user-guide/sessions-planning/)

## Open an app from a tool result

1. In an employee session, run the MCP tool that provides the app interface.
2. On the completed tool result, choose the action to open its app.
3. Review the restored tool input and result before using the app. The app starts from that saved call, so you can inspect the same evidence that produced the result.
4. Use the app to request a follow-up, add context to the message draft, or inspect an authorized resource. Review the draft in the session before sending it.

Some apps can request a model response or ask to open a link or download a file. The console asks for confirmation before those actions. The exact actions available depend on the app and the current session.

## Try the data export permissions example

The interactive example uses Security Review, Code Review, and Test Evidence views to walk through one review. Open it to explore a sample PR and test records. [Data export permissions example](/getting-started/expert-workbench-example/)

To build a workbench for your team, see [Build a Plugin App](/developer/plugin-apps/) and the [Plugin App API](/developer/plugin-app-api/).
