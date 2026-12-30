---
title: "设备执行器 CLI"
description: "安装 aiworkforce-device-exec，将电脑与平台配对并检查连接状态。"
audience:
  - developer
  - platform-engineer
product_area: integrations
last_verified: "2026-11-20"
sidebar:
  label: 设备执行器 CLI
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "45509f93798f25d8913fff575d103e8b0737c472dffe57b0e529c33d377c2963"
---

使用 `aiworkforce-device-exec` 将 macOS 或 Linux 电脑与 AI Workforce 配对后，平台就能在这台电脑上运行工具。对话、模型调用和授权由平台管理。设备 CLI 不提供创建员工、修改授权或调用管理 API 等通用 `aiworkforce` 管理功能。

客户端以适用于受支持操作系统的独立可执行文件发行。在控制台打开**添加执行设备**，即可找到发布页及当前部署的配对命令。

如需从应用或智能体访问平台，请参阅[接口总览](/zh-cn/developer/cli-sdk/)，比较 HTTP、MCP 和 SDK 的使用方式。

## 安装与验证

### 使用平台生成的安装命令

打开**个人设置 → 设备连接 → 连接电脑**。普通 Worker 选择**使用平台模型**，需要在电脑上调用已登录 Codex 账号时选择**使用本机 Codex CLI**。在准备授权的项目目录中运行弹窗生成的命令。

命令会从同一部署下载 Worker 和组件清单。每次邀请使用独立状态目录，安装目录不会写入系统 `PATH`。批准前请核对平台地址、目录、操作系统和费用提示。

在 macOS 和 Linux 上，命令可以复用 `PATH` 中的兼容可执行文件。在 Windows 上，Worker 连接期间请保持 PowerShell 前台进程运行。部署没有匹配安装包时，请打开发布页并按下面的手动步骤安装。

### 手动安装

1. **下载发行版本。** 从弹窗打开发布页，或向部署维护者获取发布压缩包。选择与操作系统和 CPU 架构匹配的 `aiworkforce-device-exec` 压缩包。
2. **校验下载。** 解压前，将压缩包的 SHA-256 摘要与发行版 `SHA256SUMS` 对应条目比较。
3. **检查运行环境。** 支持的主机是 macOS 和 Linux。将二进制文件以 `aiworkforce-device-exec` 为名安装到 `PATH` 中的目录，然后运行：

```bash
aiworkforce-device-exec doctor --json
```

`doctor` 会以 JSON 格式列出本机的检查结果。若有检查未通过，请先核对本地安装和目录权限，再尝试连接平台。

4. **执行配对。** 请将示例中的主机名换成你所在团队的平台地址。

```bash
aiworkforce-device-exec connect \
  --workspace /absolute/project/path \
  --platform https://platform.example.org
```

请将 `--workspace` 设为已批准的工作目录，并将 `--platform` 设为 AI Workforce 部署的 HTTPS 源。工具会从该目录开始执行，但仍能访问操作系统用户有权访问的其他文件。

5. **验证连接状态。** 在浏览器中批准这台电脑执行任务后，请回到终端运行以下命令。

```bash
aiworkforce-device-exec status --json
```

请等 `status` 显示 Worker 在线后再分配任务。

## 命令

| 命令                                             | 作用                                     | 检查项                                            |
| ------------------------------------------------ | ---------------------------------------- | ------------------------------------------------- |
| `connect --workspace <path> --platform <origin>` | 开始配对，并建立出站的已认证连接         | 路径必须是绝对路径。源必须是你的部署。            |
| `connect --no-browser`                           | 在这台机器上不打开浏览器，进行同样的配对 | 请按命令输出的提示在另一台设备上完成授权。        |
| `status --json`                                  | 显示 Worker 是否已连接                   | 配对或重启后，请用这条命令检查连接。              |
| `doctor --json`                                  | 检查本地执行环境                         | 安装失败时，在 `connect` 之前运行。               |
| `stop`                                           | 停止正在运行的 Worker                    | 不会卸载二进制文件，也不会撤销平台凭据。          |
| `start`、`restart`、`disconnect`                 | 管理连接生命周期                         | `disconnect` 结束这次配对会话，不会删除平台账号。 |
| `service --format launchd`                       | 打印 macOS 服务定义                      | 安装前先审阅。CLI 不会替你安装。                  |
| `service --format systemd`                       | 打印 Linux 服务定义                      | 安装前先审阅。CLI 不会替你安装。                  |

工具会以主机用户的身份执行命令。平台和已配置的模型服务商可能会收到工具结果和任务使用的文件内容。详见[安全与权限](/zh-cn/deployment/security/)。

## 无界面配对

如果这台机器没有本地浏览器，可以使用 `--no-browser`。请先确认允许在受信任的主机上执行命令，再按终端提示到另一台设备上完成授权。登录后，请运行 `status` 确认 Worker 已在线。如果授权已过期或目标目录、来源发生变化，请重新运行 `connect` 并授权。

## 作为服务运行

连接设备时不会自动安装系统服务。若要将执行器作为服务运行，请先生成对应的服务定义。

```bash
aiworkforce-device-exec service --format launchd
aiworkforce-device-exec service --format systemd
```

请核对工作目录、平台地址和运行服务的用户，再用 `launchctl` 或 `systemctl` 管理服务。`stop` 只停止当前进程。要卸载已安装的服务，请使用相应的系统工具。要解除配对，请再运行 `disconnect`。

## 配对失败时

| 你看到的情况                       | 检查                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| `connect` 之前 `doctor` 就失败     | 二进制文件、操作系统，以及工作目录的权限。                                            |
| 浏览器一直完不成批准               | 如果使用了 `--no-browser` ，请按终端提示完成授权，并核对平台地址是否正确。            |
| 浏览器已授权，但 `status` 显示离线 | Worker 必须从本机主动连接平台。请确认进程已启动且能访问平台，再运行 `status --json`。 |
| 认证被拒绝                         | 请重新登录目标平台。如果设备凭据已撤销，请重新配对。                                  |
| 工具跑在意外的目录里               | `--workspace` 就是你批准的上下文。用你想要的绝对路径重新配对。                        |

## 版本

生成的命令会绑定部署发布的 Worker 版本。升级前，请从同一部署获取替换文件，运行 `doctor --json` 检查本机环境。如果 `status` 显示的连接与目标部署不符，请重新配对。不要将一个发布线的二进制文件连接到维护者未确认的平台地址。

## 相关指南

- [运行时管理](/zh-cn/deployment/runtime-environments/)
- [安全与权限](/zh-cn/deployment/security/)
- [接口总览](/zh-cn/developer/cli-sdk/)
