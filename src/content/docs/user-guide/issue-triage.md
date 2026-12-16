---
title: "Triage an issue with AI"
description: "Use a Codex employee to review one issue, verify the recommendation and prepare a handoff."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Suppose a customer reports that an export is empty. Before sending the issue to engineering, find out whether the export contained no matching rows or whether the file failed to download.

## Ask for a recommendation

1. Open **All issues** or **Workspace issues** and select the report. Check its workspace, source and latest activity.
2. Choose **Triage issue with AI**, select a ready Codex employee hosted on the platform with access to the issue and choose **Open triage chat**. This requires the full Platform host with employee sessions.
3. Review the draft beginning with `/inbox-triage`. Add a question like the one below, then send. Opening the draft alone does not call the model.

> Separate the facts from assumptions. What single question would distinguish an empty result from a failed download? Suggest a next step for each answer.

## Decide what happens next

Each send reads a fresh snapshot. Summary access includes the title and status. Detail access adds the description and recent activity. It cannot update the issue or dispatch work. Reopen the issue to check for new replies before acting.

- **Missing evidence** — Ask for the filters and the row count shown before export. Keep the issue under review.
- **Reproducible failure** — Record the steps and expected result. For example, the exported file should contain the two rows shown in the filtered list.
- **Needs specialist review** — If an [expert workbench](/user-guide/expert-workbench/) is available, review its proposed result against the source issue before accepting it.

For implementation, follow [Create a workbench draft](/user-guide/inbox-tasks/) and verify the linked card. Check that it includes the reproduction steps and acceptance criteria.
