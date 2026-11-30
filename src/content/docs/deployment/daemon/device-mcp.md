---
title: "Configure device MCP"
description: "Edit MCP server JSON in personal settings and choose whether each device uses the shared configuration."
sidebar:
  label: Device MCP
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-30"
---

Device MCP lets an employee session use MCP tools running on the paired computer assigned to the session. The platform reads the device’s configuration at the start of each turn, and the daemon starts the configured servers on that computer.

You need a deployment and a daemon that support device MCP configuration. Before editing, pair your computer and confirm it is online. [My machines](/deployment/daemon/my-machines/)

## Set up shared MCP

1. Open **Personal settings → Device connections**.
2. Expand **Shared MCP configuration** and edit `mcp.json`. You can use **Insert Chrome DevTools example** to populate the editor and **Format MCP JSON** to check and format it.
3. Click the save icon. Devices set to **Use shared configuration** pick up the changes on their next session turn.

## Choose a device’s configuration

In **My devices**, open the device’s details and expand **Device MCP**. Select an option under **Device MCP configuration source** and save.

| Option                   | Effect                                                    |
| ------------------------ | --------------------------------------------------------- |
| Use shared configuration | Uses your account’s shared MCP configuration.             |
| Device override          | Uses the JSON saved for this device as its complete list. |
| Disabled                 | Turns off device MCP on this computer.                    |

## Write the JSON

Add up to four stdio servers under `mcpServers`. Put the executable in `command` and each argument in a separate `args` entry. Set `env` values to references such as `${env:API_TOKEN}` and make those variables available to the daemon process on the computer. To clear the shared configuration, save `{"mcpServers": {}}`.

This is the Chrome DevTools example from the editor. The daemon needs `npx` on its `PATH` to run it.

```json
{
  "mcpServers": {
    "Chrome DevTools": {
      "command": "npx",
      "args": [
        "-y",
        "chrome-devtools-mcp@1.14.0",
        "--headless",
        "--isolated",
        "--no-usage-statistics",
        "--no-performance-crux"
      ],
      "env": {}
    }
  }
}
```

## Verify in a session

In a Claude Code employee session, select the computer under **Execution location** before sending the first message. The turn shows a notice with the number of device MCP tools loaded, or an error if discovery fails. If a server fails to start, check that its executable and referenced environment variables are available to the daemon, then send a new message. [Session execution location](/deployment/daemon/session-execution/)
