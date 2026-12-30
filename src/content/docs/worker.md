---
title: "Self-hosted Worker overview"
description: "Run tools through a Worker you operate, connect mobile simulators, and record device sessions on demand."
sidebar:
  label: Worker overview
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
---

A self-hosted Worker lets an employee run tools on a [paired computer](/worker/my-machines/) you operate. You start sessions and read results in AI Workforce. The platform handles the conversation, model calls, and authorization. Your Worker executes the commands.

For tasks that exercise a running application and return acceptance evidence, start with [Verify with a Worker](/verify/).

## Who should use a self-hosted Worker

Select your computer when a task needs a checkout or test service on your private network, hardware attached to that computer, or a build that must run as its OS user. Choose platform execution when the task only needs services already connected to the platform.

To operate the web application and database yourself, see [Self-host](/deployment/self-host/). For a comparison of execution environments, see [Runtime management](/deployment/runtime-environments/).

## What leaves the computer

The checkout and device credentials are stored on your computer. File contents read by the employee and tool results travel to the platform and may reach the employee’s configured model provider. The Worker opens outbound HTTPS and WebSocket connections to the platform. The machine needs no inbound port. See [Security and permissions](/deployment/security/).

If you record a session, the platform can also retrieve video, the action timeline, and the evidence manifest from the Worker. Before recording, close any unrelated sensitive content in the target window or tab.

## Get started

1. Approve the computer and working directory, then confirm it is online. See [My machines](/worker/my-machines/).
2. Select the computer before sending the first message in an employee session. See [Session execution location](/worker/session-execution/).
3. If approval succeeds but the worker stays offline, see [Troubleshooting](/worker/troubleshooting/).

To let AI Workforce pick an available computer from the devices you have paired, [use an execution pool](/worker/execution-pools/).

For Android and iOS simulator setup and verification, see [Mobile automation](/worker/mobile/).

For examples of using a Worker with a delivery card, see [Delivery scenarios](/software-factory/overview/#delivery-scenarios).

During a device session, the platform discovers the most relevant tools first and loads additional capabilities when needed. Tool results, confirmations, task controls, and evidence use the same session record, while resource delivery continues separately from optional recording.

## Record a device session

Get a worker build that includes session recording from your deployment operator. The `v0.1.0` release predates the recorder. In an ordinary device session, the worker advertises the recording tool for the authorized target when its recorder is available.

| Target                     | Agent tool                        | Worker requirements and output                                                                                       |
| -------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Android and iOS simulators | `mcp__device__phone_recording`    | H.264 MP4. See [mobile recording setup](/worker/mobile/#record-a-mobile-session).                                    |
| Chromium                   | `mcp__device__browser_recording`  | Worker Browser Host with Playwright’s Chromium and FFmpeg installed. One WebM per recorded page owned by the agent.  |
| macOS app window           | `mcp__device__computer_recording` | FFmpeg on the worker process’s `PATH` and macOS Screen Recording permission. H.264 MP4 of the authorized app window. |

Before the first device interaction, ask the employee to call the appropriate tool with `{"action":"start"}`. At the end, have the employee call `stop` with the same tool, then use `result` to check the recording.

The video may still be transferring after capture stops. When the result includes these fields, check each separately.

- `captureState` tells you whether capture has stopped.
- `mediaState` tells you whether the recorded media is usable.
- `uploadState` tracks delivery to the platform. The value `uploaded` means the platform has acknowledged all required recording artifacts.

On a paired computer, find the videos, `manifest.json`, and `timeline.jsonl` under `execution/recordings/<recordingId>/` in the Worker’s state directory. Keep the local files until delivery completes.
