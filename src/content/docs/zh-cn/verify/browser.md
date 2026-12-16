---
title: "在浏览器中验证"
description: "为浏览器验证会话选择 Worker Browser Host 或用户明确授权的 Chrome 标签页。"
sidebar:
  label: 浏览器验证
last_verified: "2026-12-08"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "bc6bb0965a7a58e017a7b8afb3878cc89f374dd9c87db626b218a620e2c982f9"
---

浏览器验证会话需要可访问的目标和明确的授权边界。AI Workforce 提供两条 Worker 路径：由 Worker 拥有的隔离浏览器，以及用户选中并批准的 Chrome 标签页。

编写验证步骤前先选择路径。两者使用不同的浏览器上下文，也提供不同的证据能力。

## Worker Browser Host

当 Worker 需要自己打开候选版本时，使用 Browser Host。它适合预览部署、可重复测试流程，以及只能从已配对电脑网络访问的内网应用。

Worker 需已安装 Browser Host 和对应 Chromium。打开员工会话前，在**执行位置**选择在线 Worker。给员工提供已授权域名、角色、测试数据和可观察的验收标准，然后让员工：

1. 打开目标地址。
2. 观察页面状态并定位目标元素。
3. 执行约定动作。
4. 再次观察页面，将结果与标准比较。

Browser Host 将每个 Agent 的浏览器上下文与用户 Chrome 配置隔离。安装录制后端时，它可以录制该 Browser Host 会话创建和拥有的页面。若需要完整过程，应在打开目标页面前开始录制。

配对和设备选择见[我的机器](/zh-cn/worker/my-machines/)和[会话执行位置](/zh-cn/worker/session-execution/)。

## Chrome 扩展

当验证依赖已有浏览器会话时使用 AiWorkforce Chrome 扩展，例如现有 SSO 登录态或已经在 Chrome 打开的页面。Chrome 与 Worker 必须在同一台 macOS 或 Linux 机器上，并使用同一操作系统用户运行。

Worker 可操作你为本轮消息选择的标签页。

1. 安装扩展并为该 Worker 注册 Native Messaging Host。
2. 在 Platform 员工会话中选择该 Worker，然后通过消息输入框中的 `@` 或 Chrome 按钮选择要授权的标签页。
3. 发送消息后，Platform 会为本轮执行连接 Worker。员工可在已授权的文档中观察、查找、读取或点击元素。
4. 在消息输入框中点击「撤销标签页授权」可阻止新的浏览器操作。执行结束或取消后，连接会关闭。

页面导航或重载后，可能需要重新观察和重新授权。将网页附加到聊天消息时，扩展不会读取 Cookie、Storage、密码输入值或表单当前值。

Chrome 标签页连接是操作入口。当前它不会为用户选定标签页声明会话录制。若录屏是必需证据，请使用 Browser Host，并在验证说明中写明这一限制，不要把两条路径当成可互换方式。

## 选择浏览器路径

| 需求                       | Browser Host                | Chrome 扩展                        |
| -------------------------- | --------------------------- | ---------------------------------- |
| 从 URL 打开候选版本        | 支持                        | 选择 Chrome 中已打开的标签页       |
| 使用用户现有登录态         | 默认不支持                  | 使用明确授权的标签页               |
| 通过已配对机器访问内网预览 | Worker 可访问时支持         | Chrome 可访问且标签页获批时支持    |
| 录制浏览器交互             | Worker 声明浏览器录制时可用 | 当前标签页连接不提供录制           |
| 从隔离上下文重复执行       | 支持                        | 不支持；使用所选用户会话是有意选择 |

## 保持运行结果可审阅

在任务中写明目标地址或页面、候选版本、用户角色、测试数据、检查顺序和必需证据。凭据应来自已配置的执行环境，不要复制到卡片或对话中。

导航、页面变化或派发失败后，先重新观察，再使用元素引用。员工无法验证后置条件时，将检查标为受阻或未知，不要从点击回执推断成功。

继续查看[验证证据](/zh-cn/verify/evidence/)或[Web 应用交付](/zh-cn/software-factory/scenarios/web-application-delivery/)流程。

## 录制 QA 工作台运行

工作台请求独立浏览器录制时，选择标有**免扩展录屏**的 Worker。核对草稿中的目标网址后发送。独立浏览器不会继承个人 Chrome 登录态。需要已有登录态时，另行选择并授权标签页。

打开报告，逐条对照断言与[留存证据](/zh-cn/verify/evidence/)。找不到可选 Worker 时，检查设备连接和它声明的录制能力。应用开发者可以[声明录制请求](/zh-cn/developer/plugin-app-api/#请求-worker-录制)。
