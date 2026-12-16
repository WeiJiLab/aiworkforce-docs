---
title: "Review employee experience and workspace memory"
description: "Extract a lesson from a run, check its scope and decide what the team should share."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

A tester discovers that a report must finish refreshing before the row count is reliable. Keep the exact test run as evidence. Save the reusable check as an employee experience. Share a workspace rule only if it applies across the team.

## Extract one lesson

1. In the employee profile, open **Employee experiences** and choose **Create an employee experience automation**. Select the workspace employee who performed the work.
2. Test the automation with an eligible completed source task run. Choose **Run once** and inspect the result. If the list is empty, verify the employee and source run before scheduling more work.
3. Return to the profile and refresh. Expand a suggestion under **Awaiting confirmation**. Follow the source session when available and compare the suggestion with the recorded result.
4. Edit the title, scope and lesson. For example, limit the scope to the monthly report and save “Wait until the refresh indicator disappears before comparing row counts.” Confirm useful advice, reject unsupported claims and revoke confirmed advice that later expires.

## Share a project convention

Confirming an employee experience keeps it with that employee. For a team rule, add a reviewed entry to [workspace memory](/user-guide/knowledge-context/). To import from a local assistant, choose **Import memory**, copy the prompt and run it in the intended project. Review the output, remove private data, then paste and save it. Employees with read access can use the shared content in later tasks.

## Schedule maintenance

In a memory maintenance trigger, choose the workspace or project. Choose a schedule and check the time zone, or use accumulation to process pending memories by count or age. Repeated updates to one matching memory count once. After the first run, compare the selected scope with the records processed. See [triggers and schedules](/automate/triggers-schedules/).
