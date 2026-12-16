---
title: "Build a built-in app"
description: "Explore Inbox and Plugin regression, register a team calendar page, and verify access in Platform."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

Platform maintainers register built-in apps and ship them with Platform. Each app builds its page as a separate React Remote that the host loads on demand. A Python adapter connects the app to the current user and business services.

## Registered apps

- **Inbox** (`builtin:inbox`) displays workspace issues. The host supplies notifications, AI triage, and employee app actions. To add just an action or panel, see [Extend the built-in Inbox](/developer/inbox-extensions/).
- **Plugin regression** (`builtin:plugin-regression`) lets administrators create online regression jobs, inspect results, and review cases. The backend adapter checks administrator access.

For a UI installed with an employee plugin, see [Build a Plugin App](/developer/plugin-apps/). To preview a new file format, see [Build a Viewer App](/developer/viewer-apps/).

## Register a team calendar

Run these commands from the Platform repository root with uv and pnpm installed. Start before creating `plugins/team-calendar/`. The first command creates the app, registers it with the host, and updates lockfiles. The second checks generated configuration against the registry.

```sh
uv run --project backend --frozen python .agents/skills/create-builtin-plugin/scripts/scaffold.py team-calendar --register
uv run --project backend --frozen python devtools/builtin_registry.py --check
```

1. Find `team-calendar` in `frontend/plugins/platform-host/builtins.json`. Verify that the page export is `TeamCalendarPage` and that `plugins/team-calendar/frontend/public/plugin-app.json` declares `builtin:team-calendar`.
2. Replace the sample page in `plugins/team-calendar/` with a calendar view. Connect the current user and calendar service in `backend/bootstrap/team_calendar.py` and check workspace read access.
3. Add an authenticated route and navigation entry in the host. Open `builtin:team-calendar` through `MainSlot`. The registry determines which apps the host can load. The host defines the page URL.

## Verify the page and access

Check that the page loads in isolated preview. Then sign in to Platform, open the calendar from navigation, copy its URL, and refresh. Verify that the same workspace appears. Open the URL with an account that lacks access to that workspace. Confirm that the server denies the read and the page retains no calendar data from the previous account.
