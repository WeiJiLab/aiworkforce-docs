---
title: "My machines"
description: "Connect a macOS, Linux or Windows computer, verify the worker is online, and manage its pairing."
sidebar:
  label: My machines
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

## Pair your computer

Open **Device connections** in personal settings and choose **Connect a computer**. Select the operating system and architecture, then choose **Use the platform model** or **Use local Codex CLI**. Run the generated command in the project directory you want to authorize. If Windows package availability cannot be confirmed, follow the release link to check for an x64 or ARM64 build.

The generated command downloads the Worker and its component manifest from the same deployment. It creates a separate state directory for the invitation and keeps the install directory outside the system `PATH`. Review the platform address, directory, account, and cost notice before approval. For manual installation or service management, see [Device Executor CLI](/integrations/cli/).

### Windows

Open PowerShell in the project directory you want to authorize. Replace the platform address below with your deployment’s HTTPS address. Keep the foreground process running while you work.

```powershell
aiworkforce-device-exec.exe connect --foreground --workspace . --platform https://platform.example.org
```

### macOS and Linux

On the computer, run the following commands. Replace both example values with the absolute project path and your platform address.

```bash
aiworkforce-device-exec doctor --json
aiworkforce-device-exec connect \
  --workspace /absolute/project/path \
  --platform https://platform.example.org
```

### Approve the connection

Confirm host execution in the terminal. In the browser, review the account, computer, and directory before approving. Over SSH, add `--no-browser` to `connect` and open the printed authorization link on another device.

## Verify the connection

Check the online indicator in **Device connections**. On macOS and Linux, the CLI starts a background worker after approval. Run `aiworkforce-device-exec status --json` and confirm the worker is online. Then [select the computer for a session](/worker/session-execution/).

## Manage connected computers

Open **Device connections** in personal settings to check status, mark a default computer, or revoke access. `stop` pauses the local worker and retains its pairing. Use `start` to resume. To end the pairing, run `aiworkforce-device-exec disconnect`.

On macOS or Linux, for startup at boot, generate a service definition with `service --format launchd` or `service --format systemd`. Review the user, directory, and platform address before installing it yourself. See the [Device Executor CLI](/integrations/cli/).
