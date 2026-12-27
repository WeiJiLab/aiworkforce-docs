---
title: "我的机器"
description: "连接 macOS、Linux 或 Windows 电脑，确认设备在线并管理配对。"
sidebar:
  label: 我的机器
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "a308db9c96f3b11df23706960af602744312b36a549321dfd3be875113b4cec1"
---

## 配对电脑

在个人设置中打开**设备连接**，选择**连接电脑**。按操作系统和架构下载 Worker，将可执行程序所在目录加入 `PATH`。如果无法确认 Windows 安装包，请通过发布页链接检查是否有对应的 x64 或 ARM64 版本。

### Windows

在准备授权的项目目录中打开 PowerShell，将示例地址替换为平台的 HTTPS 地址。工作期间保持前台进程运行。

```powershell
aiworkforce-device-exec.exe connect --foreground --workspace . --platform https://platform.example.org
```

### macOS 和 Linux

在电脑上运行以下命令，将两个示例值换成你的项目绝对路径和平台地址。

```bash
aiworkforce-device-exec doctor --json
aiworkforce-device-exec connect \
  --workspace /absolute/project/path \
  --platform https://platform.example.org
```

### 批准连接

在终端确认允许主机执行，再在浏览器中核对账号、电脑和目录后批准。通过 SSH 连接时，可给 `connect` 加上 `--no-browser`，在另一台设备上打开终端显示的授权链接。

## 确认上线

请在**设备连接**中查看在线状态。在 macOS 和 Linux 上，批准配对后 CLI 会启动后台 Worker。你可以运行 `aiworkforce-device-exec status --json` 确认 Worker 已上线，再[为会话选择这台电脑](/zh-cn/worker/session-execution/)。

## 管理已连接的电脑

在个人设置的**设备连接**中查看在线状态、标记默认设备或撤销授权。`stop` 暂停本机 Worker 并保留配对，`start` 可再次启动。要解除配对，运行 `aiworkforce-device-exec disconnect`。

在 macOS 或 Linux 上如需开机启动，可用 `service --format launchd` 或 `service --format systemd` 生成服务定义，核对运行账号、目录和平台地址后自行安装。完整命令见[设备执行器 CLI](/zh-cn/integrations/cli/)。
