---
title: "自托管机器概览"
description: "在自托管机器上执行工具、连接 Android 模拟器，并配置按需会话录制。"
sidebar:
  label: 概览
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-01"
  sourceHash: "d9d0f89b7f22caab2047af2f67954c3b5a86dd7723c159002dd866bbf68eb9f5"
---

Daemon 让数字员工在你管理的 macOS 或 Linux 电脑上执行工具。你仍在 AI Workforce 里发起会话、查看结果。平台负责对话、模型调用和授权，电脑负责执行命令。

## 谁应该使用 Daemon

如果任务依赖内网里的代码仓库或测试服务、这台电脑上的硬件，或必须以本机用户身份运行的构建命令，可以把执行位置设在这台电脑上。任务只需使用平台已连接的服务时，直接选择平台执行即可。

如果团队需要自己运行 Web 应用和数据库，请参阅[自托管部署](/zh-cn/deployment/self-host/)。各种运行方式的适用条件见[运行时管理](/zh-cn/deployment/runtime-environments/)。

## 什么会离开这台电脑

代码检出目录和设备凭据保存在本机。员工读取的文件内容和工具结果会发送到平台，并可传给该员工配置的模型服务。Daemon 主动向平台发起 HTTPS 和 WebSocket 连接，电脑无需开放入站端口。详见[安全与权限](/zh-cn/deployment/security/)。

## 开始使用

1. 批准电脑和工作目录，确认设备在线。见[我的机器](/zh-cn/deployment/daemon/my-machines/)。
2. 打开员工会话，在发送第一条消息前选中这台电脑。见[会话执行位置](/zh-cn/deployment/daemon/session-execution/)。
3. 如果浏览器已批准但设备仍离线，按症状查看[故障排查](/zh-cn/deployment/daemon/troubleshooting/)。

想让 AI Workforce 从已配对的电脑中选择可用设备，可以[使用执行池](/zh-cn/deployment/daemon/execution-pools/)。

## 连接 Android 模拟器

启动并解锁本机的 Android 模拟器。用 Android SDK Platform-Tools 中的 ADB 运行 `adb devices`，找到状态为 `device` 的 `emulator-PORT`。此连接授权访问所选模拟器的主屏幕并向它发送输入。

运行命令前，替换示例路径、平台地址和模拟器序列号。每个模拟器连接使用项目目录之外独立的私有状态目录。

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/android-state \
  --name "Android Emulator" \
  --android-adb /absolute/android-sdk/platform-tools/adb \
  --android-emulator emulator-5554
```

在浏览器中批准设备，保持前台进程运行。设备上线后，在发送首条消息前将**执行位置**设为 **Android Emulator**。让员工观察一次模拟器画面，确认连接可用。模拟器重启后，停止旧的前台进程并重新运行 `connect`，让 Worker 绑定到本次启动的实例。

## 录制设备会话

向部署管理员获取包含会话录制能力的 Worker 构建。`v0.1.0` 发布时录制功能尚未加入。普通设备会话中，Worker 会在已授权目标具备录制条件时声明对应工具。

| 目标            | Agent 工具                        | Worker 端依赖与产物                                                                                     |
| --------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Android 模拟器  | `mcp__device__mobile_recording`   | Worker 进程的 `PATH` 中有 `scrcpy`。输出 H.264 MP4。                                                    |
| iOS 模拟器      | `mcp__device__mobile_recording`   | macOS 上的 `xcrun simctl`，使用已选模拟器。输出 H.264 MP4。                                             |
| Chromium 浏览器 | `mcp__device__browser_recording`  | Worker Browser Host 安装 Playwright 的 Chromium 和 FFmpeg。每个由该 Agent 打开的录制页面输出一个 WebM。 |
| macOS 应用窗口  | `mcp__device__computer_recording` | Worker 进程的 `PATH` 中有 FFmpeg，并获得 macOS 屏幕录制权限。输出已授权窗口的 H.264 MP4。               |

录制按需启动。以 Android 测试为例，让员工在首次操作设备前调用 `mcp__device__mobile_recording`，传入 `{"action":"start"}`。用 `status` 确认 `captureState` 为 `recording` 后执行测试。结束时用同一工具调用 `stop`，完成视频写入并取得产物清单。执行租约内还可以用 `result` 再次查询清单。

视频、`manifest.json` 和 `timeline.jsonl` 保存在 Worker 本机。通过设备配对建立的连接可在 Worker 状态目录下的 `execution/recordings/<recordingId>/` 找到这些文件。会话会收到产物清单。

看板验收使用专门的工具白名单，当前未开放录制工具。使用该验收会话提供的截图工具采集证据，并写入交接材料。
