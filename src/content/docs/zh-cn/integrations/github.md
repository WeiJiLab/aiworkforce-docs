---
title: "GitHub"
description: "用个人访问 Token 连接 GitHub 仓库，轮询 Issue 与 Pull Request 活动，并导入未关闭的 Issue。"
sidebar:
  label: GitHub
last_verified: "2026-11-18"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "b84a3ced34f8d800c29bbe53a9df7d52af1a2cc1bd98995bb7d8f97348add81a"
---

你可以用工作空间中的个人访问 Token 连接 GitHub 仓库。要让数字员工使用这份 Token，请单独为它授权。平台会定期读取 GitHub 活动，匹配规则后启动自动化任务（Job）。轮询时平台只读取数据，不会发表评论、添加标签、提交评审、关闭事项或推送代码。

你可以连接 GitHub.com 或使用 HTTPS 域名的 GitHub Enterprise 实例。凭据的通用规则见[代码仓库](/zh-cn/integrations/code-repositories/)。

## 它是什么

连接会引用指定 GitHub 实例的个人访问 Token。添加该 Token 有权访问的仓库后，你可以为仓库配置事件规则，也可以把未关闭的 Issue 导入空间事项。软件工厂项目可以指定一个 GitHub Actions 工作流，让看板记录流水线运行结果。

## 何时使用

例如，要在有人评论 Issue、更新 Pull Request、提交评审、推送分支或完成 Actions 运行时启动任务，可以为 GitHub 仓库配置事件规则。其他代码托管平台的配置方法见 [GitLab](/zh-cn/integrations/gitlab/) 或[云效 Codeup](/zh-cn/integrations/yunxiao/)。如果只需导入事项，管理员接入 [Jira](/zh-cn/integrations/jira/) 或 [Linear](/zh-cn/integrations/linear/) 后也可以从这些来源导入。

## 两边交换什么

仓库发现会保存原生仓库 ID、路径、网页地址、克隆地址和默认分支。这些地址里不放密钥。

平台轮询 GitHub REST API 时只保存允许的事件字段。传给 Job 的输入包含 `schema_version`、`id`、`source_id`、`type`、`received_at` 和 `data`，不包含 Token、模型或工作目录。事件中的提交 SHA 来自 GitHub。若任务要测试该提交，请先核对运行环境实际检出的版本。

Issue 导入复制标题、正文、来源键、状态和链接。正文超过 20,000 字时会截断，并保留原链接。评论、附件和子任务关系留在 GitHub。

| 轮询能观察到的活动                                | 规则可以按什么筛选                             |
| ------------------------------------------------- | ---------------------------------------------- |
| Issue 打开、关闭、重新打开、添加或移除标签        | 标签                                           |
| 新增 Issue 评论                                   | 评论文本、评论者身份                           |
| Pull Request 打开、更新、转为可审阅               | 目标分支。打开和更新还可以筛选草稿             |
| Pull Request 关闭、合并、重新打开、添加或移除标签 | 标签                                           |
| Pull Request 会话评论                             | 评论文本、评论者身份                           |
| Review 提交或撤销                                 | 已提交的 Review 可按批准、要求修改或仅评论筛选 |
| Review 代码行评论                                 | 评论文本、评论者身份                           |
| 分支推送                                          | 分支模式。操作者未知                           |
| Actions 工作流完成                                | 分支、工作流名称、运行结果                     |

评论事件默认接受所有者、成员和协作者的评论，并跳过机器人。一条规则可以包含 1 至 12 个事件条件。只要事件满足其中一个条件的全部筛选项，就会匹配这条规则。

## 如何连接

### 仓库访问

1. 打开工作空间的「外部服务凭据」，添加 GitHub 个人访问 Token。实例填 `https://github.com`，或者 GitHub Enterprise Server 的 HTTPS 域名。不要带用户名、密码、路径、查询参数或片段。
2. 打开「集成」或工作空间的仓库列表。创建一条引用该凭据的连接，并给它起名。连接属于工作空间。
3. 浏览这个 Token 能访问的仓库，把本空间要用的加进来。核对克隆地址和默认分支。
4. 为需要访问仓库的员工分别授予这份凭据的使用权限。拥有凭据管理权限的工作空间成员可以修改元数据和授权。管理接口不会返回密钥明文。

使用细粒度 Token 访问组织仓库时，请先在 Resource owner 中选择组织，再选择仓库。仓库搜索框只会在已选的所有者下查找仓库。组织可能要求管理员审批。只有组织策略允许时才可以使用 Classic Token。如果组织要求单点登录（SSO）授权，请先在 GitHub 完成授权。

### 事件规则

1. 创建或打开 Job，选择 GitHub 事件。
2. 按仓库名或所有者选择仓库。已有来源会直接复用。仓库还没连接时，选择器使用你能访问的连接。Job 只保存对这条连接的引用，不复制 Token。
3. 选择事件，并尽量缩小筛选范围。新规则保存后默认停用。
4. 用样例预览匹配结果并检查输入 Schema。预览不会创建运行或向 GitHub 发送消息。
5. 发布 Job，再启用规则。第一次成功读取只记录基线。

### 导入 Issue

1. 打开「导入任务」，选择 GitHub。
2. 选择本工作空间里已启用的 GitHub Token。这个选择器接受 github.com 的 Token。GitHub Enterprise 的 Token 不会出现在这里。
3. 选择该 Token 能读取 Issue 的仓库。
4. 勾选未关闭的 Issue 并导入。每批最多 25 项。已经导入的会跳过。

## 连接之后能做什么

员工获得工作空间授权后，可以用该 Token 读取允许访问的文件。要写入文件或推送代码，Token 和员工授权都必须允许相应操作。机器上的个人 Git 凭据无法代替工作空间授权。

匹配的事件会启动已发布 Job 的一次运行。之后怎样由人确认再进入交付，见 [Issue 自动化](/zh-cn/workflows/issue-automation/)和 [Pull Request 自动化](/zh-cn/workflows/pull-request-automation/)。内置的 Pull Request 查看器用于已连接的 GitHub 仓库。

要在看板上记录 GitHub Actions 的运行结果，请在软件工厂项目中绑定相应的流水线。若要在工作流完成时启动 Job，请单独配置轮询规则。详见 [CI/CD 集成](/zh-cn/software-factory/cicd/)。

## 权限与凭据

请按下表为 Token 选择任务所需的权限。例如，只有 Metadata 读取权限时，数字员工无法读取代码或 Issue。

| 操作                             | 细粒度 Token 需要包含 |
| -------------------------------- | --------------------- |
| 列出仓库、读取文件和分支         | Contents：Read        |
| Issue 和 Issue 评论              | Issues：Read          |
| Pull Request、Review、代码行评论 | Pull requests：Read   |
| 已完成的 Actions 运行            | Actions：Read         |

平台会按已启用的规则请求相应的接口。GitHub Enterprise 调用该实例的 `/api/v3`。每次轮询都会复查工作空间执行权限、仓库和连接的关联、Token 归属，以及来源是否仍启用。读取事件不会给员工 Git 写权限。

平台会加密保存 Token。删除前，请先解除连接、员工授权、交付项目和未完成任务对它的引用。在平台删除凭据不会终止已启动的会话，原 Token 在 GitHub 上也可能继续有效。请到 GitHub 撤销或更换 Token。

## 限制

平台通过轮询读取事件。同一来源成功同步后至少要等 60 秒才会再次读取。网络延迟或来源较多时，间隔可能更长。遇到限流时，平台会保留当前读取位置（游标）并至少等待 15 分钟。每个列表最多读取 10 页，每页 100 条。如果列表不完整或本次轮询超过 45 秒，平台会保留原游标并显示错误。

首次成功读取时，平台只记录当前状态，不会为历史事件启动任务。暂停来源会丢弃尚未触发任务的事件。恢复后，平台会重新记录当前状态并跳过暂停期间的事件。停用某类事件的全部规则后，平台会清除这类事件的基线，下次订阅时重新建立。

平台通过比较当前打开的 Pull Request 列表来识别变化，因此可能漏掉两次轮询之间新建又关闭的 PR。PR 更新事件会将 PR 作者记为操作者，并在事件中注明这一限制。检测新建 Issue 时会查询所有状态，所以很快关闭的 Issue 也可能被发现。平台根据分支当前的 SHA 检测推送。分支从 A 变到 B 后再回到 A，仍可能再次触发任务。删除分支或标签不会触发任务。由于平台无法识别分支推送者，Job 向受监控分支推送代码时可能再次触发自己。建议将结果推送到单独的分支。

平台只扫描最近 7 天内更新过的 Pull Request 的评审记录。PENDING 状态的评审不会触发任务。两次轮询之间提交又撤销的评审也无法还原。对于 Actions，平台会读取最近 7 天内创建的工作流运行，用运行 ID 和 attempt 区分多次尝试。当前版本不支持 `Checks completed` 或评审讨论串的解决状态事件。每条规则只能订阅一个仓库，不支持用户名白名单或按正则表达式筛选评论。平台目前也不支持 GitHub App、仓库 Webhook、历史回填或手动重放事件。

作者是 Bot 时，Issue、Pull Request、评论、Review 和工作流事件不触发。

Issue 导入不迁移评论、附件和子任务，不会持续同步，也不会写回。已关闭的 Issue 不会出现在列表里。再次导入会跳过收件箱里已有的记录，并保留后来的人工修改。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [代码仓库](/zh-cn/integrations/code-repositories/)
- [Issue 自动化](/zh-cn/workflows/issue-automation/)
- [Pull Request 自动化](/zh-cn/workflows/pull-request-automation/)
- [事件驱动自动化](/zh-cn/automate/event-driven/)
