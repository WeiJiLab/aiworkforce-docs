---
title: "开发内置应用"
description: "从事项和插件回归了解内置应用，注册团队日历页面并验证访问权限。"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-16"
  sourceHash: "e41f6d6312ce0201d1a8f36088c171060b07de460c87cce2dee27697bc323db9"
---

内置应用由平台维护者注册，随平台版本一起发布。每个应用把页面单独构建为 React Remote，由宿主按需加载。后端通过 Python 适配器接入当前用户和业务服务。

## 已注册的应用

- **事项**（`builtin:inbox`）展示工作空间中的事项。宿主提供通知、AI 分拣和员工应用入口。只需添加一个操作或面板时，参阅[扩展内置事项应用](/zh-cn/developer/inbox-extensions/)。
- **插件回归**（`builtin:plugin-regression`）供管理员创建在线回归任务、查看评估结果和复核用例。后端适配器负责校验管理员权限。

如果界面随员工插件安装，参阅[开发 Plugin App](/zh-cn/developer/plugin-apps/)。要为文件预览增加一种格式，参阅[开发 Viewer App](/zh-cn/developer/viewer-apps/)。

## 注册团队日历

执行示例前，请安装 uv 和 pnpm，并确认 `plugins/team-calendar/` 目录尚不存在。在平台源码仓库根目录依次运行下面两条命令。第一条命令会创建应用、向宿主注册应用并更新依赖锁文件。第二条命令会检查生成的配置是否与注册表一致。

```sh
uv run --project backend --frozen python .agents/skills/create-builtin-plugin/scripts/scaffold.py team-calendar --register
uv run --project backend --frozen python devtools/builtin_registry.py --check
```

1. 在 `frontend/plugins/platform-host/builtins.json` 中找到 `team-calendar`，确认页面导出名为 `TeamCalendarPage`，并核对 `plugins/team-calendar/frontend/public/plugin-app.json` 中的 ID 为 `builtin:team-calendar`。
2. 在 `plugins/team-calendar/` 中将示例页面替换为日历视图。在 `backend/bootstrap/team_calendar.py` 中接入当前用户和日历服务，按工作空间校验读取权限。
3. 在宿主中添加需要登录的路由和导航入口，通过 `MainSlot` 打开 `builtin:team-calendar`。注册表只决定宿主可以加载哪些应用，页面地址由宿主定义。

## 验证页面与权限

先在独立预览中检查页面能否加载，再登录完整平台，从导航进入日历，复制页面地址并刷新，确认仍显示同一工作空间。换用无权访问该空间的账号打开同一地址，确认服务端拒绝读取，页面也没有残留上一个账号的日历数据。
