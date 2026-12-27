---
title: 数字员工市场配置
description: 设置 FDE 市场和岗位模板构建器使用的 Git 仓库地址与 Token。
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "d81af9db2e5d1d306ee634047273ff77c8e13f2c18a169755bd885e6c13345d4"
---

在**管理控制台 → 数字员工市场**选择 Claude Code 或 Codex。为每种运行时分别保存并校验市场仓库与 Git 凭据。更新失败时，先核对提示中的仓库和 Git 操作，再判断是否需要更换凭据。

请先在这一页初始化构建器，然后在[岗位模板构建](/zh-cn/build/builder/)中打开会话，编辑 Agent 包。要从已有插件开始构建，可以到[标准数字员工市场](/zh-cn/build/market/)中选择插件。

请妥善保管 Git Token，避免在员工指令、Skill 或会议记录中泄露凭据。
