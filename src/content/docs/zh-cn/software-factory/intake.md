---
title: "工作进入与待办"
description: "在任何员工修改代码之前，把进入的请求变成已确认的草稿。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "8e09fcf8c6d9e105502b6803ea89f5032e1f36b82dd2f8507634b94b6966ee8f"
---

团队收到请求后，可以先把它整理成交付草稿。尚未获准进入开发的草稿和卡片都属于待办。要确认一项功能的范围并交给员工开发，请参阅[需求到卡片](/zh-cn/software-factory/requirements-to-card/)。

## 请求从哪里进入

你可以在空间事项列表中查看已收集或导入的请求。若自动化任务使用了**收集任务 / 事项**工具，请在运行记录里查找服务端回执，核对保存的事项编号。只看到聊天摘要时，请先确认事项是否已保存。你也可以将事项送到工作台项目中创建草稿。具体步骤见[空间事项](/zh-cn/user-guide/inbox-tasks/)。

核对草稿的范围、验收标准和允许变更的仓库。看板要求人工决定时，在卡片上答复。标准看板启用需求接入编排后，可自动将已澄清（`READY`）的卡片派发到开发。需要强制审阅时，先检查目标看板的配置，再转入草稿。见[人工确认](/zh-cn/user-guide/human-approval/)。

## 让待办可以被检查

每个事项都应显示来源和审阅状态。定期检查同一来源时，请使用稳定的来源标识，并核对本次运行的记录，确认更新了哪些事项。无需修改软件的事项可以留在收件箱里。

验收标准的写法见[需求写作](/zh-cn/learn/requirements-writing/)。请按[项目](/zh-cn/user-guide/projects/)中的步骤检查工作台配置，卡片就绪后即可跟进[任务分派](/zh-cn/software-factory/dispatch/)。
