---
title: "Connect your client with MCP"
description: "Connect Qoder IDE or Cursor to AI Workforce, authorize a workspace, and look up project memory and stories."
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-24"
---

How did your team prevent duplicate refunds last time? Use the Model Context Protocol (MCP) to find the decision, read the related story, and update its progress from your AI client. You can connect without creating a digital employee.

## Before you connect

- Ask your administrator whether your deployment supports workspace MCP and get the platform’s HTTPS address.
- You need [execution access](/administration/teams-access/) to the workspace. Viewers cannot authorize a connection. You can search memory without a board. Creating a story requires an available board.

## 1. Add a remote server

Add a **Streamable HTTP** server named `aiworkforce`. Replace `example.com` with your platform domain and keep `/mcp`. For browser authorization, enter only the URL. For a personal access token, use the [PAT configuration](#optional-connect-with-a-personal-access-token) below.

```json
{
  "mcpServers": {
    "aiworkforce": {
      "url": "https://example.com/mcp"
    }
  }
}
```

- **Qoder IDE** — Open **Settings → MCP Services → Add** and choose project scope. Alternatively, add the server to `.qoder/mcp.json`. In the project list, hover over the server and click the key icon on the right.
- **Cursor Agent CLI** — Add the server to `.cursor/mcp.json`. From the project directory, run `agent mcp enable aiworkforce` followed by `agent mcp login aiworkforce`.

If the file already lists other servers, add only the `aiworkforce` entry inside `mcpServers`.

## 2. Authorize in the browser

Only approve a request you just initiated. Sign in to AI Workforce, check the client, account, workspace name and ID, then select **Allow access**. The browser returns the result to your local client.

Each connection grants access to one workspace. Confirm the preselected workspace if only one is available, or choose one if several are listed. If none appear, ask your administrator for execution access or select **Request to join a team**. Reconnect after gaining access.

## 3. Try a read-only query

Check that the client lists six tools. Replace “refund” with a keyword your team uses and send this prompt.

```text
Use only aiworkforce tools to search project memory and stories for “refund”.
List matching boards, story IDs and statuses. Read the first matching story by ID
and summarize its acceptance criteria. Tell me if nothing matches.
Do not save memory, create stories or change anything.
```

A successful tool call with a result confirms the connection. For empty results, check the workspace and keyword first.

## 4. Try writing in a test workspace

Saved memories are immediately shared with workspace members. Keep secrets, customer data and unverified conclusions out of memory. Card changes may sync to a linked external board. New stories start with execution paused.

```text
In the test workspace, save a memory called “Refund deduplication” stating that
we check the payment reference before retrying to avoid duplicate refunds.
Create a story called “Verify refund deduplication” with the description
“Simulate duplicate callbacks” and the acceptance criterion “One refund per payment”.
If several boards are available, ask me to choose first. Read the new story and
use its current version to set status to in_progress and progress to “Test data ready”.
Read it again and report the ID, version and status.
```

| Task                                              | MCP tools                                      |
| ------------------------------------------------- | ---------------------------------------------- |
| Search and save project memory                    | `search_project_memory`, `save_project_memory` |
| Search stories and read one by ID                 | `search_stories`, `get_story`                  |
| Create a story and update its content or progress | `create_story`, `update_story`                 |

## Optional: Connect with a personal access token

Skip this section if you authorized in the browser. If you cannot open a browser, add both your AI Workforce personal access token (PAT) and workspace ID to the server’s `headers` in your client’s MCP configuration.

1. Set `AIWO_PAT` in the local environment your client inherits. Use the token alone, without the Bearer prefix. Restart the client to pick up the variable. Never commit the token.
2. Choose the example for your client. Replace the existing `aiworkforce` entry and keep any other servers. Substitute your platform domain for `example.com` and your workspace ID for `"53"`, keeping the quotes. For example, a URL containing `/workspaces/53` identifies workspace `53`.
3. Reconnect and repeat the read-only query in step 3. PAT connections skip browser authorization.

### [Claude Code](https://code.claude.com/docs/en/mcp) · `.mcp.json`

```json
{
  "mcpServers": {
    "aiworkforce": {
      "type": "http",
      "url": "https://example.com/mcp",
      "headers": {
        "Authorization": "Bearer ${AIWO_PAT}",
        "X-Aiwo-Workspace": "53"
      }
    }
  }
}
```

### [Cursor](https://cursor.com/docs/context/mcp) · `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "aiworkforce": {
      "url": "https://example.com/mcp",
      "headers": {
        "Authorization": "Bearer ${env:AIWO_PAT}",
        "X-Aiwo-Workspace": "53"
      }
    }
  }
}
```

### [Qoder IDE](https://docs.qoder.com/user-guide/chat/model-context-protocol) · `.qoder/mcp.json`

Use the URL from step 1 and authorize in the browser. Qoder IDE does not document variable expansion in `headers`. Avoid copying another client’s variable syntax.

## Troubleshooting

- **Qoder shows zero tools** — Finish browser authorization, then switch from **All** back to the project list to refresh it.
- **Switching workspaces** — Disconnect the current authorization, reconnect and select the target workspace. A request header cannot change the workspace bound to an OAuth token.
- **Version conflict** — Use `get_story` to read the latest version. Review other people’s changes before submitting that version as `expected_version`.
