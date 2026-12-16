---
title: "Extend the built-in Inbox"
description: "Add an issue action and a revision-aware panel to a trusted Platform build, then check how a chat receives issue data."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

This guide adds a host-defined panel to the [built-in Inbox](/developer/built-in-apps/). Employee MCP Apps can also offer issue actions through the `workspace_issue` context. See the [Plugin App API](/developer/plugin-app-api/).

## Add a read-only revision panel

Define an `IssueContribution` with a unique ID. In `issueExtensions` in `frontend/src/app/issue-extensions.tsx`, add `{ id: review.id, order: 10, allowed: scope => scope.userId > 0, create: () => review }` to the array passed to `resolveExtensions`. Keep the existing chat and employee apps.

```tsx
import type { IssueContribution } from "@aiworkforce/platform-host/inbox";
import { Eye, RefreshCw, X } from "lucide-react";
import { IconButton } from "@/shared/ui";
import { uiText } from "@/shared/lib/front-language";

export const review: IssueContribution = {
  id: "issue-revision-review",
  Action: ({ open }) => (
    <IconButton
      label={uiText("查看事项版本", "Review issue revision")}
      onClick={open}
    >
      <Eye size={16} />
    </IconButton>
  ),
  Canvas: ({ target, revision, refresh, close }) => (
    <section>
      <p>
        {target.workspaceId} / {target.issueId} · v{revision}
      </p>
      {revision !== target.revision && (
        <IconButton
          label={uiText("查看当前版本", "Show current revision")}
          onClick={() => refresh(target.revision)}
        >
          <RefreshCw size={16} />
        </IconButton>
      )}
      <IconButton
        label={uiText("关闭版本面板", "Close revision panel")}
        onClick={close}
      >
        <X size={16} />
      </IconButton>
    </section>
  ),
};
```

The **Action** receives the current target and an `open()` callback. **Canvas** receives that target and the revision selected when the panel opened. The host supplies actions only for issues with a revision. Use the workspace and issue IDs together when loading data.

1. Open an issue and choose **Review issue revision**. Check both IDs and the selected version.
2. Update the issue in another view and refresh the issue data. When the revisions differ, choose **Show current revision**. The callback changes the selected version. Fetch the authorized content separately if your panel needs it.
3. Close the panel and switch to an issue with the same ID in a different workspace. Verify that the previous panel and its data are gone.

## Connect an employee conversation

The built-in [triage action](/user-guide/issue-triage/) uses this fragment in the packaged Agent Plugin’s `plugin.json`.

```json
{
  "extensions": {
    "run.aiworkforce": {
      "chat": {
        "context": "workspace_issue",
        "skills": ["inbox-triage"],
        "defaultSkill": "inbox-triage"
      }
    }
  }
}
```

Package the declared skill directories and their resources with the application. The list must match the packaged skills and include the default. Register the app ID, plugin and context provider in the host. Mount `AppChatDock` with the user, app, workspace, resource ID and revision. The host creates a session through `POST /api/sessions/apps` and uses the returned `default_skill` to prepare a draft.

Check permissions and revision when opening the session. On each send, re-read the issue for the acting user. Summary access supplies identifiers, revision, title and status. Detail access adds the description and up to 20 recent activities. Treat these fields as data. Verify that removing issue access blocks the next request. Test with a platform-hosted Codex employee. The standalone preview cannot run employee sessions.
