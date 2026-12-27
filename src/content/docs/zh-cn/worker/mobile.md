---
title: "自托管 Worker 的移动端自动化"
description: "将 Android 和 iOS 模拟器连接到自己运维的 Worker，验证设备连接并采集移动端测试证据。"
sidebar:
  label: 移动端自动化
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-01"
  sourceHash: "922fdb6c444507b0481079718a3382bf1329b9ceef9754d6c6dab3ab9366efa8"
---

你可以通过自托管 Worker 授权 Claude Code 员工使用本机模拟器。在 Android 上，员工可以查看画面、读取 UI 树并发送输入。使用 iOS 模拟器时，Worker 连接只提供截图。要安装、启动或操作 iOS 候选应用，请使用已获授权的构建或测试环境。

向部署管理员获取包含所需移动端能力的 Worker 构建。每个模拟器连接都使用项目目录之外独立的私有状态目录。运行以下命令前，替换示例路径、平台地址和模拟器标识。

## 连接 Android 模拟器

启动并解锁本机的 Android 模拟器。用 Android SDK Platform-Tools 中的 ADB 运行 `adb devices`，找到状态为 `device` 的 `emulator-PORT`。此连接授权访问所选模拟器的主屏幕并向它发送输入。

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/android-state \
  --name "Android Emulator" \
  --android-adb /absolute/android-sdk/platform-tools/adb \
  --android-emulator emulator-5554
```

模拟器重启后，停止旧的前台进程并重新运行 `connect`，让 Worker 绑定到本次启动的实例。

## 连接 iOS 模拟器

在 macOS 上启动模拟器，然后运行 `xcrun simctl list devices booted` 查找它的 UDID。

```bash
aiworkforce-device-exec connect --foreground \
  --workspace /absolute/project/path \
  --platform https://platform.example.org \
  --state-dir /absolute/private/ios-state \
  --name "iOS Simulator" \
  --ios-simulator "SIMULATOR_UDID"
```

Worker 从自身的 `PATH` 查找 `xcrun`，也可以用 `--ios-xcrun` 指定其绝对路径。

## 在会话中验证连接

在浏览器中批准设备，保持前台进程运行。设备上线后，在发送首条消息前将**执行位置**设为对应的模拟器。让员工观察一次当前画面，确认连接可用。见[会话执行位置](/zh-cn/worker/session-execution/)。

- Android 的 `phone_observe` 返回截图和 UI 树。`phone_act` 使用最新的观察 ID 发送点击、滑动等输入。
- iOS 的 `phone_ios_observe` 返回截图和所选模拟器的 UDID。

## 录制移动端会话

使用包含会话录制能力的 Worker 构建。`v0.1.0` 发布时录制功能尚未加入。Android 录制需要将 `scrcpy` 安装到 Worker 进程的 `PATH` 上。若 Worker 已运行，安装后重新连接。iOS 由 Worker 通过 `xcrun simctl` 录制所选模拟器。

在普通设备会话中，让员工在首次操作设备前调用 `mcp__device__phone_recording`，传入 `{"action":"start"}`。用 `status` 确认 `captureState` 为 `recording` 后执行测试。结束时用同一工具调用 `stop`，完成 H.264 MP4 写入并取得产物清单。视频位于 Worker 状态目录下的 `execution/recordings/<recordingId>/`。

## 采集看板验收证据

看板验收使用专门的工具白名单，目前未开放会话录制。在所需的检查点用验收会话提供的工具采集截图，并将截图或工具返回的证据引用写入交接材料。
