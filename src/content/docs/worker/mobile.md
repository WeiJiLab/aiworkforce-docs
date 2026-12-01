---
title: "Mobile automation on a self-hosted Worker"
description: "Connect Android and iOS simulators to a Worker you operate, verify the connection, and capture mobile test evidence."
sidebar:
  label: Mobile automation
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-01"
---

Give a Claude Code employee access to a local simulator through a Worker you operate. Android supports screen and UI inspection and input. The iOS Simulator connection provides read-only screenshots. Install, launch, and exercise iOS builds from your authorized build or test environment.

Get a Worker build with the mobile capabilities you need from your deployment operator. Set a separate private state directory outside the project for each simulator connection. Replace the example paths, platform address, and simulator identifier in the commands below.

## Connect an Android emulator

Start and unlock a local Android emulator. Run `adb devices` with ADB from Android SDK Platform-Tools and find the `emulator-PORT` entry with status `device`. The connection grants access to the selected emulator’s main display and input.

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/android-state \
  --name "Android Emulator" \
  --android-adb /absolute/android-sdk/platform-tools/adb \
  --android-emulator emulator-5554
```

After restarting the emulator, stop the old foreground process and rerun `connect` so the Worker binds to the new boot.

## Connect an iOS Simulator

On macOS, start the simulator and run `xcrun simctl list devices booted` to find its UDID.

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/ios-state \
  --name "iOS Simulator" \
  --ios-simulator "SIMULATOR_UDID"
```

The Worker finds `xcrun` on its `PATH`. You can also supply its absolute path with `--ios-xcrun`.

## Verify the connection in a session

Approve the device in the browser and keep the foreground process running. Once it is online, select the simulator under **Execution location** before sending the first message. Ask the employee to inspect the current screen. See [Session execution location](/worker/session-execution/).

- On Android, `mobile_observe` returns a screenshot and the UI tree. `mobile_act` uses a fresh observation ID to send input such as taps or swipes.
- On iOS, `mobile_ios_observe` returns a screenshot and the selected simulator’s UDID.

## Record a mobile session

Use a Worker build that includes session recording. The `v0.1.0` release predates the recorder. For Android, install `scrcpy` on the Worker process’s `PATH` and reconnect the Worker if it is already running. On iOS, the Worker records the selected simulator using `xcrun simctl`.

In an ordinary device session, ask the employee to call `mcp__device__mobile_recording` with `{"action":"start"}` before the first device interaction. Have the employee wait for `status` to report `recording` in `captureState`, then run the test. Call `stop` through the same tool to finalize the H.264 MP4 and return its manifest. Find the video under `execution/recordings/<recordingId>/` in the Worker’s state directory.

## Capture board verification evidence

Board verification sessions use a dedicated tool allowlist that currently excludes session recording. Capture screenshots at the required checkpoints with the tools available in the verification session, then include the screenshots or returned evidence references in the handoff.
