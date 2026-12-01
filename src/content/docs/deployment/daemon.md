---
title: "Self-hosted machines overview"
description: "Run tools on a self-hosted machine, connect an Android emulator, and configure on-demand session recording."
sidebar:
  label: Overview
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-01"
---

A daemon lets an employee run tools on a macOS or Linux computer you manage. You start sessions and read results in AI Workforce. The platform handles the conversation, model calls, and authorization. Your computer executes the commands.

## Who should use a daemon

Select your computer when a task needs a checkout or test service on your private network, hardware attached to that computer, or a build that must run as its OS user. Choose platform execution when the task only needs services already connected to the platform.

To operate the web application and database yourself, see [Self-host](/deployment/self-host/). For a comparison of execution environments, see [Runtime management](/deployment/runtime-environments/).

## What leaves the computer

The checkout and device credentials are stored on your computer. File contents read by the employee and tool results travel to the platform and may reach the employee’s configured model provider. The daemon opens outbound HTTPS and WebSocket connections to the platform. The machine needs no inbound port. See [Security and permissions](/deployment/security/).

## Get started

1. Approve the computer and working directory, then confirm it is online. See [My machines](/deployment/daemon/my-machines/).
2. Select the computer before sending the first message in an employee session. See [Session execution location](/deployment/daemon/session-execution/).
3. If approval succeeds but the worker stays offline, see [Troubleshooting](/deployment/daemon/troubleshooting/).

To let AI Workforce pick an available computer from the devices you have paired, [use an execution pool](/deployment/daemon/execution-pools/).

## Connect an Android emulator

Start and unlock a local Android emulator. Run `adb devices` with the ADB executable from Android SDK Platform-Tools and find the `emulator-PORT` entry whose status is `device`. This connection grants access to the selected emulator’s main display and input.

Replace the example paths, platform address, and emulator serial before running the command. Use a separate private state directory outside the project for each emulator connection.

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/android-state \
  --name "Android Emulator" \
  --android-adb /absolute/android-sdk/platform-tools/adb \
  --android-emulator emulator-5554
```

Approve the device in the browser and keep the foreground process running. Once it is online, select **Android Emulator** under **Execution location** before the first message. Ask the employee to observe the screen to verify the setup. After restarting the emulator, stop the old foreground process and rerun `connect` so the worker binds to the new boot.

## Record a device session

Get a worker build that includes session recording from your deployment operator. The `v0.1.0` release predates the recorder. In an ordinary device session, the worker advertises the recording tool for the authorized target when its recorder is available.

| Target           | Agent tool                        | Worker requirements and output                                                                                       |
| ---------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Android emulator | `mcp__device__mobile_recording`   | `scrcpy` on the worker process’s `PATH`. H.264 MP4.                                                                  |
| iOS Simulator    | `mcp__device__mobile_recording`   | macOS and `xcrun simctl` for the selected simulator. H.264 MP4.                                                      |
| Chromium         | `mcp__device__browser_recording`  | Worker Browser Host with Playwright’s Chromium and FFmpeg installed. One WebM per recorded page owned by the agent.  |
| macOS app window | `mcp__device__computer_recording` | FFmpeg on the worker process’s `PATH` and macOS Screen Recording permission. H.264 MP4 of the authorized app window. |

Recording starts on demand. To record an Android test, ask the employee to call `mcp__device__mobile_recording` with `{"action":"start"}` before the first device interaction, then wait for `status` to report `recording` in `captureState` before running the test. At the end, have the employee call `stop` with the same tool to finalize the video and return its manifest. The `result` action retrieves the manifest again during the same execution lease.

Videos, `manifest.json`, and `timeline.jsonl` stay on the worker. For these connections, find them under `execution/recordings/<recordingId>/` inside the worker’s state directory. The session receives the manifest.

Board verification uses a dedicated tool allowlist that excludes the recording tools. Use the available screenshot tools to capture verification evidence for the handoff.
