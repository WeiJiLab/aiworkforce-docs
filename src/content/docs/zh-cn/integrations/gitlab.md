---
title: "GitLab"
description: "用个人访问 Token 连接 GitLab 实例、关联项目，并在交付项目上读取 Issue。"
sidebar:
  label: GitLab
last_verified: "2026-11-18"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "52dce70ed8fd459a440f75c1b6b257cd9a031c96df0660f215b5177e16ceebc1"
---

你可以连接 GitLab.com 或自建 GitLab 实例，浏览个人访问 Token 有权读取的项目。将仓库绑定到交付项目后，团队就可以在项目中查看该仓库的 Issue。

Token、实例和员工授权的共同规则见[代码仓库](/zh-cn/integrations/code-repositories/)。

## 它是什么

添加凭据时，请指定 GitLab 实例地址，再用这份凭据创建工作空间连接。添加项目后，可以选择其中一个仓库作为交付项目的只读工作项来源。

## 何时使用

需要让员工或软件工厂访问 GitLab 仓库时，请按下面的步骤配置连接。平台目前只支持通过 [GitHub](/zh-cn/integrations/github/) 轮询 Pull Request 或 Issue 事件。要一次性导入仓库中的事项，可以选择 GitHub 或[云效 Codeup](/zh-cn/integrations/yunxiao/)。GitLab 暂不支持这种导入方式。

## 两边交换什么

发现过程调用实例的 `/api/v4`，保存原生项目 ID、路径、网页地址、克隆地址和默认分支。项目可以在组里，也可以在多层子组里。地址是 HTTPS，里面没有凭据。

选择 GitLab Issues 作为工作项来源后，你可以在交付项目中查看已绑定仓库的 Issue 及其评论（notes）。如需发表评论、更改标签或关闭 Issue，请到 GitLab 操作。

## 如何连接

1. 在「外部服务凭据」里添加 GitLab 个人访问 Token。实例填 HTTPS 域名，例如 `https://gitlab.com` 或自建 GitLab 的主机。不要把组或项目路径加在后面。
2. 在「集成」或仓库列表中，用该凭据创建一条 GitLab 连接并命名。保存后无法再更改托管平台和实例。
3. 浏览项目，把本空间要用的加进来。核对克隆地址和默认分支。
4. 授权每一个应该使用该凭据的员工。

如果项目列表为空或请求返回 403、404，请核对 Token、项目成员身份、组策略和实例地址。请使用 API 访问 Token，Deploy Token 无法完成这里的 API 请求。涉及单点登录（SSO）或管理员审批时，请直接在 GitLab 中检查授权状态。

## 连接之后能做什么

请给数字员工授予该凭据的使用权限。任务引用这份凭据后，员工就可以在 Token 的授权范围内访问 GitLab。拉取代码需要 `read_repository`。如果任务包括推送代码，请单独核对 Token 和项目成员的写入权限。

在交付项目上添加工作项来源，选择 GitLab Issues，再选一个已经绑定到该项目的仓库。保存后打开来源即可阅读 Issue。看板上的流水线供应商是 GitHub Actions 和云效 Flow。见 [CI/CD 集成](/zh-cn/software-factory/cicd/)。

## 权限与凭据

列出项目通常需要 `read_api`，拉取代码需要 `read_repository`。请按任务需要授予权限。平台会加密保存 Token。删除凭据前，请先解除员工授权和仓库引用。删除后，已启动的会话会继续运行。若要让 Token 失效，请在 GitLab 中撤销它。

凭据属于工作空间。系统记录创建人；当前有凭据管理权限的人都可以管理它。

## 限制

当前集成可以只读访问交付项目里的 Issue。它不支持轮询 GitLab 事件、通过 Merge Request 触发任务或将 GitLab Issue 导入空间事项。内置 Pull Request 查看器只适用于已连接的 GitHub 仓库。使用 GitLab 进行交付前，请核对目标项目、员工授权和流水线，确认交付适配器支持该实例。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [代码仓库](/zh-cn/integrations/code-repositories/)
- [CI/CD 集成](/zh-cn/software-factory/cicd/)
- [软件工厂概览](/zh-cn/software-factory/overview/)
