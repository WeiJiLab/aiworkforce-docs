---
title: "Linear"
description: "从管理员为工作空间配置的 Linear 团队导入未关闭的 Issue。"
sidebar:
  label: Linear
last_verified: "2026-11-20"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "e13dfc7cd5458847331d3b44f14c5aed44575cd022415bca3f3dea7fb1c28ee5"
---

管理员配置 Linear 团队并为你授权后，你可以将该团队未关闭的 Issue 一次性导入**空间事项**。导入时只能选择管理员配置的来源，无法通过 OAuth 连接其他团队或浏览团队列表。导入只会读取 Linear 数据，不会把修改写回 Linear。

## 它是什么

管理员在部署配置中为每个 Linear 来源指定工作空间、可用用户名单和团队 key，并填写存放个人 API key 的密钥变量名。只有名单中具备该空间执行权限的用户才能在导入时看到这个来源。

## 何时使用

需要跟进 Linear 中未关闭的 Issue 时，你可以把它们导入收件箱。其他来源的导入方式见 [GitHub](/zh-cn/integrations/github/)、[云效 Codeup](/zh-cn/integrations/yunxiao/) 和 [Jira](/zh-cn/integrations/jira/)。

## 两边交换什么

预览时，平台通过 Linear API 读取指定团队中未关闭的 Issue，显示编号、标题、描述、状态和链接，跳过已完成和已取消的事项。导入时，平台将标题、正文、来源键、状态和链接保存为收件箱任务。正文超过 20,000 字的部分会被截断，你可以通过原链接查看全文、评论、附件和子 Issue。平台只发送读取请求，不跟随重定向。

## 如何连接

### 导入任务的人

1. 打开「导入任务」，选择 Linear。
2. 如果弹窗提示尚未配置来源，请联系管理员配置 Linear 团队。
3. 选中来源。名称旁边是连接名和团队 key。
4. 来源若显示尚未就绪，说明部署里还没有 API key。补上之前，导入不可用。
5. 勾选未关闭的 Issue 并导入。每批最多 25 项。已经在收件箱里的会被标出并跳过。

### 自建部署的管理员

把一条来源加进部署的事项导入列表。API key 放在密钥库里。列表条目只保存变量名。

| 字段     | 填写什么                                       |
| -------- | ---------------------------------------------- |
| 身份     | 稳定的来源编号，以及使用者能认出的名称。       |
| 供应商   | `linear`。                                     |
| 工作空间 | 工作空间编号，以及允许调用这条来源的用户编号。 |
| 范围     | Linear 团队 key。                              |
| 凭据     | 能读取该团队的个人 API key 的变量名。          |

把后端环境变量 `ISSUE_IMPORT_SOURCES` 设为 JSON 数组。将示例编号和范围替换为已获准的工作空间、用户与 Linear 团队。通过密钥库提供 `LINEAR_IMPORT_TOKEN`。部署注入数组与凭据后，重启后端。

```json
[
  {
    "id": "linear-example",
    "name": "Linear team import",
    "provider": "linear",
    "workspace_id": 42,
    "user_ids": [101],
    "scope": "ENG",
    "token_env": "LINEAR_IMPORT_TOKEN"
  }
]
```

## 连接之后能做什么

导入后，请在**空间事项**中打开任务，核对描述后再将已确认的事项转为工作台草稿。导入不会创建会话或启动开发。平台会根据 Linear Issue ID 跳过已导入的事项，保留团队在收件箱中做的修改。手动录入的记录以及自动化任务用其他来源键保存的记录不会自动合并。

## 权限与凭据

只有列入来源名单且拥有工作空间执行权限的成员才能导入事项。平台只在后端使用有权读取目标团队数据的 API key，不会将密钥发给浏览器。如果 Token 变量为空，来源会显示为尚未就绪，无法读取事项。要让员工调用 Linear，请单独授权。

## 限制

导入后，平台不会轮询 Linear、订阅 Webhook 或更新原 Issue。成员无法在导入界面直接填写密钥或切换团队。读取失败时，整批任务都不会写入。请求超时后，请重新预览，只导入仍然缺少的事项。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [Issue 自动化](/zh-cn/workflows/issue-automation/)
- [空间事项](/zh-cn/user-guide/inbox-tasks/)
- [Jira](/zh-cn/integrations/jira/)
