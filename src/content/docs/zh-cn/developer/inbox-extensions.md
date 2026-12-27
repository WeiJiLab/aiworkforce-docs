---
title: "扩展内置事项应用"
description: "在平台宿主中添加事项操作和版本面板，验证分拣会话如何读取事项。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "46f8188fabe3f6fea67dbc56024b5d949137ec9f4d4f00da9d3110a04b1acce4"
---

本文演示如何为[内置应用](/zh-cn/developer/built-in-apps/)中的事项详情添加宿主自定义面板。员工 MCP App 也可以通过 `workspace_issue` 上下文提供事项操作，参阅 [Plugin App API](/zh-cn/developer/plugin-app-api/)。

## 添加只读版本面板

在宿主前端定义一个 ID 唯一的 `IssueContribution`。在 `frontend/src/app/issue-extensions.tsx` 的 `issueExtensions` 中，仿照分拣对话的注册方式，在传给 `resolveExtensions` 的数组中加入 `{ id: review.id, order: 10, allowed: scope => scope.userId > 0, create: () => review }`。保留现有对话和员工应用。

```tsx
import type { IssueContribution } from "@aiworkforce/platform-host/inbox";
import { Eye, RefreshCw, X } from "lucide-react";
import { IconButton } from "@/shared/ui";
import { uiText } from "@/shared/lib/front-language";

export const review: IssueContribution = {
  id: "issue-revision-review",
  Action: ({ open }) => (
    <IconButton
      label={uiText("查看事项版本", "Review issue revision")}
      onClick={open}
    >
      <Eye size={16} />
    </IconButton>
  ),
  Canvas: ({ target, revision, refresh, close }) => (
    <section>
      <p>
        {target.workspaceId} / {target.issueId} · v{revision}
      </p>
      {revision !== target.revision && (
        <IconButton
          label={uiText("查看当前版本", "Show current revision")}
          onClick={() => refresh(target.revision)}
        >
          <RefreshCw size={16} />
        </IconButton>
      )}
      <IconButton
        label={uiText("关闭版本面板", "Close revision panel")}
        onClick={close}
      >
        <X size={16} />
      </IconButton>
    </section>
  ),
};
```

**Action** 接收当前目标和 `open()` 回调。**Canvas** 接收当前目标和打开面板时选中的版本。只有事项带有版本时，宿主才提供这些操作。加载数据时，用空间 ID 和事项 ID 共同定位事项。

1. 打开事项，点击**查看事项版本**，核对两个 ID 和选中的版本。
2. 在另一个视图中更新事项，刷新事项数据。版本不同时点击**查看当前版本**。回调会切换选中的版本。如果面板需要显示正文，请使用当前用户的权限单独请求正文。
3. 关闭面板，切换到另一个空间的同号事项，检查旧面板及其数据是否已清除。

## 接入员工会话

内置的[事项分拣](/zh-cn/user-guide/issue-triage/)使用随应用打包的 Agent Plugin，以下是它的 `plugin.json` 片段。

```json
{
  "extensions": {
    "run.aiworkforce": {
      "chat": {
        "context": "workspace_issue",
        "skills": ["inbox-triage"],
        "defaultSkill": "inbox-triage"
      }
    }
  }
}
```

将声明的技能目录和资源随应用打包。列表要与包内技能一致，并包含默认技能。在宿主中注册应用 ID、插件和上下文提供者。挂载 `AppChatDock` 时传入用户、应用、空间、资源 ID 和版本。宿主通过 `POST /api/sessions/apps` 创建会话，根据返回的 `default_skill` 预填草稿。

宿主在创建会话时会校验权限和版本。每次发送消息时，宿主都会按本轮操作者的权限重新读取事项。拥有摘要权限就能读取标识、版本、标题和状态。要读取描述和最近最多 20 条活动，需要详情权限。应用应把这些字段作为数据处理。请使用平台托管的 Codex 员工测试，撤销事项访问权后再发送一次请求，确认宿主会拒绝访问。独立预览宿主不提供员工会话。
