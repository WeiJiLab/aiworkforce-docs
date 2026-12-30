---
title: "自托管 Worker 概览"
description: "通过自己运维的 Worker 执行工具、连接移动端模拟器并按需录制设备会话。"
sidebar:
  label: Worker 概览
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "80cd2e620613d2d0abea348d35206480188e6eca43c0288fa2cf44f32d3fe41e"
---

通过自托管 Worker，数字员工可以在你管理的[已配对电脑](/zh-cn/worker/my-machines/)上运行命令。你可以在 AI Workforce 中发起会话并查看结果。平台会管理对话、调用模型并检查工具授权。

任务需要操作运行中的应用并返回验收证据时，从[通过 Worker 验证](/zh-cn/verify/)开始。

## 谁应该使用自托管 Worker

如果任务依赖内网里的代码仓库或测试服务、这台电脑上的硬件，或必须以本机用户身份运行的构建命令，可以把执行位置设在这台电脑上。任务只需使用平台已连接的服务时，直接选择平台执行即可。

如果团队需要自己运行 Web 应用和数据库，请参阅[自托管部署](/zh-cn/deployment/self-host/)。各种运行方式的适用条件见[运行时管理](/zh-cn/deployment/runtime-environments/)。

## 什么会离开这台电脑

代码检出目录和设备凭据保存在本机。员工读取的文件内容和工具结果会发送到平台，并可传给该员工配置的模型服务。Worker 主动向平台发起 HTTPS 和 WebSocket 连接，电脑无需开放入站端口。详见[安全与权限](/zh-cn/deployment/security/)。

如果开启会话录制，平台还可以从 Worker 取回视频、操作时间线和证据清单。录制前，请先关闭目标窗口或页面中与任务无关的敏感内容。

## 开始使用

1. 批准电脑和工作目录，确认设备在线。见[我的机器](/zh-cn/worker/my-machines/)。
2. 打开员工会话，在发送第一条消息前选中这台电脑。见[会话执行位置](/zh-cn/worker/session-execution/)。
3. 如果浏览器已批准但设备仍离线，按症状查看[故障排查](/zh-cn/worker/troubleshooting/)。

想让 AI Workforce 从已配对的电脑中选择可用设备，可以[使用执行池](/zh-cn/worker/execution-pools/)。

Android 和 iOS 模拟器的配置与验证步骤见[移动端自动化](/zh-cn/worker/mobile/)。

通过[交付场景](/zh-cn/software-factory/overview/#交付场景)了解如何将 Worker 用在交付卡片上。

设备会话会优先发现最匹配的工具，需要时再加载其他能力。工具结果、确认、任务控制和证据会写入同一会话记录，资源交付与可选的录制流程分开进行。

## 录制设备会话

向部署管理员获取包含会话录制能力的 Worker 构建。`v0.1.0` 发布时录制功能尚未加入。普通设备会话中，Worker 会在已授权目标具备录制条件时声明对应工具。

| 目标                  | Agent 工具                        | Worker 端依赖与产物                                                                                     |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Android 和 iOS 模拟器 | `mcp__device__phone_recording`    | 输出 H.264 MP4。见[移动端录制配置](/zh-cn/worker/mobile/#录制移动端会话)。                              |
| Chromium 浏览器       | `mcp__device__browser_recording`  | Worker Browser Host 安装 Playwright 的 Chromium 和 FFmpeg。每个由该 Agent 打开的录制页面输出一个 WebM。 |
| macOS 应用窗口        | `mcp__device__computer_recording` | Worker 进程的 `PATH` 中有 FFmpeg，并获得 macOS 屏幕录制权限。输出已授权窗口的 H.264 MP4。               |

在首次操作设备前，让员工调用对应工具并传入 `{"action":"start"}`。结束时用同一工具调用 `stop`，再用 `result` 查看录制结果。

停止录制后，视频可能仍在传输。请查看结果中的以下字段，确认录制、文件生成和上传的进度。

- `captureState` 表示录制是否已经停止。
- `mediaState` 表示录制文件是否可用。
- `uploadState` 表示平台接收文件的进度。显示 `uploaded` 时，平台已确认收到全部必需的录制产物。

在已配对的电脑上，视频、`manifest.json` 和 `timeline.jsonl` 位于 Worker 状态目录下的 `execution/recordings/<recordingId>/`。请保留本机文件，直到传输完成。
