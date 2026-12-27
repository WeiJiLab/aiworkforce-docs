---
title: "云效 Codeup"
description: "连接阿里云云效，使用 Codeup 仓库、导入 Projex 工作项，并绑定 Flow 流水线。"
sidebar:
  label: 云效
last_verified: "2026-11-18"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "4d8c3b5c5825cc5c6f6194f800a4c871e7b908c7a63974c3c54db72d269e2cca"
---

你可以通过云效（阿里云 DevOps）连接 Codeup 仓库、导入 Projex 工作项或绑定 Flow 流水线。这三项服务分别检查权限。请为云效 Token 勾选任务实际需要的权限。

连接的共同规则见[代码仓库](/zh-cn/integrations/code-repositories/)。

## 它是什么

可以连接中心版 `https://codeup.aliyun.com`，也可以连接主机名以 `.devops.aliyuncs.com` 结尾的 Region 实例。连接中心版时，请同时保存组织的原生 ID。连接可以列出 Codeup 仓库。导入的人可以用自己的 Token 和项目选择器，把 Projex 工作项导入空间事项。交付项目可以绑定一条 Flow 流水线，供看板记录。

## 何时使用

例如，团队可以把 Projex 中的缺陷导入收件箱，让员工在 Codeup 仓库中修复，再用 Flow 检查变更。若要轮询 Issue 和 Pull Request 事件，请参阅 [GitHub](/zh-cn/integrations/github/)。从管理员配置的来源导入事项，请参阅 [Jira](/zh-cn/integrations/jira/) 或 [Linear](/zh-cn/integrations/linear/)。

## 两边交换什么

仓库发现保存原生仓库 ID、路径、网页地址、克隆地址和默认分支。中心版调用 `openapi-rdc.aliyuncs.com`。Region 实例调用该实例上的 `/oapi/v1`。克隆地址不携带凭据。Codeup 连接必须填写在云效上实际登录用的 Git 用户名。

每次导入 Projex 工作项时，可以选择任务、需求或缺陷中的一个分类，再选择组织（仅中心版）、项目和工作项。收件箱会保留标题、正文、原生编号、原始状态和云效返回的链接。导入只会读取云效数据。你可以在云效中查看评论、附件和后续更新。

绑定 Flow 流水线后，看板会记录该流水线的运行情况。执行发布任务时，员工会使用项目中配置的流水线工具。

## 如何连接

### Codeup 仓库

1. 在「外部服务凭据」里添加云效个人访问令牌。中心版使用 `https://codeup.aliyun.com`。Region 令牌必须使用准确的 `https://<实例>.devops.aliyuncs.com`。
2. 创建 Codeup 连接。选择中心版或 Region。中心版要填写组织原生 ID，并填写云效要求的 Git 登录名。
3. 浏览仓库，把本空间要用的加进来。
4. 授权每一个应该使用该凭据的员工。

### 导入 Projex

1. 打开「导入任务」，选择云效。
2. 选择你已启用的云效 Token。还没有的话，可以在弹窗里添加。弹窗会把它和其他加密的工作空间凭据放在一起，不会把明文回显出来。
3. 中心版先选 Token 能访问的组织，再选 Projex 项目。Region 不选组织，直接用 Token 上的实例。
4. 选择任务、需求或缺陷，勾选后导入。每批最多 25 项。

只有未归档且逻辑状态（logical status）为正常的工作项才能导入。平台会保留云效返回的自定义状态名称，不会根据中文名称判断事项是否已完成。

### 在交付项目上使用 Flow

在软件工厂项目中选择目标环境，再从配置的云效服务中选择一条 Flow 流水线。使用中心版时，请先选择组织。要执行发布任务，请为发布员工配置该环境选用的流水线工具。详见 [CI/CD 集成](/zh-cn/software-factory/cicd/)。

## 连接之后能做什么

获得授权的员工可以在 Token 允许的范围内拉取和修改 Codeup 仓库。导入 Projex 后，平台只创建空间事项，不会启动会话或开发任务。确认事项后，你可以通过 [Issue 自动化](/zh-cn/workflows/issue-automation/)和交付看板继续跟进。

若要直接在交付项目中查看 Projex 工作项，请另行添加 Projex 来源，填写项目 ID、分类 ID、版本和 Token。这样就不必先将工作项导入收件箱。

## 权限与凭据

列出仓库、读取代码、读取 Projex 工作项和通过 Git 拉取代码都需要相应的权限。要导入 Projex，Token 必须能读取组织、项目和工作项，仅有 Codeup 仓库权限时会导入失败。请在云效账号设置中创建中心版令牌。使用 Region 时，请进入对应实例的个人访问令牌设置。

Token 加密保存。在工作空间里删除它，不会在云效上撤销，也不会停掉正在运行的会话。平台阻止删除时，先去掉授权和连接引用。

## 限制

平台不会轮询 Codeup 或 Projex 事件，也不会把导入后的修改写回云效。平台按实例、组织和原生工作项 ID 识别重复事项，即使更换 Token 或分类也会跳过已导入的工作项。项目和工作项搜索各自最多覆盖前 10,000 条记录。组织列表会显示云效返回的全部组织。

一个 Token 不能混用中心版和 Region。Region Token 绑错了主机，就浏览不到那家企业。GitHub 的 Pull Request 查看器不用于 Codeup。

## 相关文档

- [集成目录](/zh-cn/integrations/overview/)
- [代码仓库](/zh-cn/integrations/code-repositories/)
- [Issue 自动化](/zh-cn/workflows/issue-automation/)
- [CI/CD 集成](/zh-cn/software-factory/cicd/)
