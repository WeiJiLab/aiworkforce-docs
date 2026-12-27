---
title: "自托管"
description: "在自己的主机上部署 AI Workforce，配置本地开发环境或单机发布环境，并检查服务和数据备份。"
audience:
  - platform-engineer
product_area: deployment
last_verified: "2026-11-20"
sidebar:
  label: 自托管平台
translation:
  source: en
  status: complete
  sourceVersion: "2026-11-20"
  sourceHash: "83c346e390b691e3c5a4e66149881d5accfa9f604a75db6b112312d6519e1954"
---

选择自托管后，你的团队负责运行 AI Workforce 的 Web 应用、后端和 PostgreSQL，并管理工作空间文件和服务记录的存放位置。工作空间、数字员工和工作流的使用方式与运营方托管的版本相同。

平台服务提供本地开发栈和面向单机的 Compose 发布流程。设备执行器也可以单独部署到 Kubernetes，连接已有的平台。

如果还在选择平台和设备的部署位置，先看[运行时管理](/zh-cn/deployment/runtime-environments/)。

## 企业如何部署和管理数字员工

| 企业需要控制什么                 | 如何配置                                                                               | 谁负责运行                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 会话记录和工作空间文件的存放位置 | 在企业运维的主机上部署平台、PostgreSQL 和持久化数据卷。                                | AI Workforce 后端驱动模型调用、检查授权并保存记录。企业运维服务、备份数据并管理升级。          |
| 哪台机器可以操作项目文件         | 在持有项目文件的电脑上配对设备执行器，创建会话时选中它。平台可以继续由运营方托管。     | 平台管理会话与授权。工具以设备上的操作系统用户身份运行，只能访问该用户有权限读取或修改的文件。 |
| 哪个服务可以收到推理请求         | 为员工使用的运行内核配置模型端点。要求推理留在企业网络内时，选择在内网完成推理的端点。 | 平台把本次推理所需的提示、文件内容和工具结果发给该端点。                                       |

例如，团队可以让数字员工在已配对的开发机上测试私有仓库中的改动。如果企业需要自行保管会话历史，可以把平台部署在企业主机上。平台会把推理请求发送到模型渠道中配置的端点。[选择会话执行位置](/zh-cn/worker/session-execution/) · [配置模型渠道](/zh-cn/administration/configuration/)

## 可以运行什么

| 布局                      | 它是什么                                                                           | 预期                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 本地开发栈                | `deploy/local`：Compose、源码挂载、前后端热更新、本地数据卷                        | 检出平台源码后即可配置并启动个人开发环境。                                                       |
| 主机模式开发              | `deploy/local/deploy.sh`：PostgreSQL 在 Compose 里，API 和前端进程在主机上         | 适合直接在主机上调试前后端。中断脚本后，前后端进程会停止。                                       |
| 单机发布                  | `deploy/shared/compose`：PostgreSQL 16、后端镜像、前端镜像和 Caddy，由环境入口启动 | 一台主机原地更新，更新期间这台主机有一段不可用时间。不要在源码目录里直接运行共享发布脚本。       |
| 平台的 Kubernetes 或 Helm | 项目目前没有维护 Operator 或 Chart                                                 | 自行打包时，需要安排迁移顺序、挂载数据卷、指定运行时所在的服务并配置就绪检查。                   |
| 多机滚动更新              | 尚未实现                                                                           | 发布路径在一台主机上更新，迁移和启动期间会停掉正在运行的应用。负载均衡和共享存储不在这条路径里。 |

发布时请使用目标环境构建的镜像。执行 `docker pull` 前，向部署负责人核对镜像地址和版本。发布主机必须使用通过该环境校验的运行配置，不能直接复制开发机的 `deploy/local/.env`。

## 服务各自做什么

| 部分          | 职责                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------- |
| Web 应用      | 工作空间界面。发布用的 Compose 把它放在 Caddy 后面。本地栈把它发布到主机端口。            |
| 后端          | 数字员工、会话、授权、自动化，以及模型循环。                                              |
| PostgreSQL 16 | 账号、工作空间记录、会话和自动化状态。                                                    |
| 数据卷        | 数据库文件、工作空间目录和后端的 home 目录。发布栈还会保留代理的证书数据。                |
| 设备执行器    | 可选，需在 Compose 之外单独安装。执行器会从获准的电脑主动连接平台，并在该电脑上运行工具。 |

发布用的 Compose 在代理上提供 HTTP 和 HTTPS，不把 PostgreSQL 暴露到公网端口。本地 Compose 会把前端、后端和 PostgreSQL 发布到主机端口，并且不运行 Caddy。

自托管平台会在本地保存会话数据，但每次调用模型时，平台都会把任务所需的提示词、文件内容和工具结果发送到指定的模型端点。如果推理数据必须留在内网，请选择在内网完成推理的端点。

## 前提

本地栈需要：

- Docker Engine 或 Docker Desktop，以及 Compose v2
- 平台源码仓库
- 从示例复制来的 `deploy/local/.env`，并换掉其中的占位密钥
- 后端能访问你将使用的模型端点、MCP 服务和代码托管站点

组织已经在运维的发布主机需要：

- 该环境自己的入口，由它调用共享发布脚本
- 该入口会校验的运行配置
- 存放数据库和工作空间数据卷的磁盘
- 对外域名的 DNS 记录，以及用于在反向代理上终止 TLS 连接的证书
- 与这套数据库一起长期使用的同一组认证密钥和加密密钥

不要把生产密钥写进 `deploy/local/.env`。

## 启动本地栈

在平台仓库根目录分两步运行下面的命令。先执行第一行复制配置文件，替换本地配置中的占位值后再运行 Docker Compose。

```bash
cp deploy/local/.env.example deploy/local/.env
docker compose --env-file deploy/local/.env \
  -f deploy/local/docker-compose.yml up --build
```

首次启动前，请检查复制出的文件，替换所有以 `replace-with` 开头的占位值。这份配置仅供本地开发使用。

PostgreSQL 通过健康检查后，后端容器会先执行向后兼容的数据库扩展迁移（expand）并更新 DBOS schema，再启动 API。首次运行 `up --build` 时会自动完成这些步骤，无需单独执行迁移命令。

然后打开：

- 前端：<http://localhost:5173>
- 后端：<http://localhost:8080>

示例配置允许在本地创建账号。如果本地数据库为空，请打开前端登录页，创建第一个账号并设置至少 8 位的密码。登录后，管理员可以在**运行时内核**里填写模型渠道的服务地址、凭据和模型标识符。配置步骤见[平台配置](/zh-cn/administration/configuration/)。

请依次检查进程状态和服务是否就绪。

```bash
curl 'http://localhost:8080/api/health/live'
curl 'http://localhost:8080/api/health/ready'
```

`/api/health/live` 用来检查进程是否在运行，检查时不会访问数据库。要确认实例能否按部署角色提供服务，请访问 `/api/health/ready`，这项检查包含数据库连接。兼容接口 `/api/health` 也会检查数据库。`/api/version` 返回当前进程对应的发布 SHA，本地开发环境的默认值为 `local`。

服务就绪后，请发起一次短会话，确认模型能回复。如果任务需要 MCP 服务或私有仓库，请让数字员工试读一份获准访问的资料，检查服务连接和仓库凭据是否可用。

默认端口已被占用时，修改 `deploy/local/.env` 里的 `FRONTEND_PORT`、`BACKEND_PORT` 或 `POSTGRES_PORT`，然后重新启动。

如果 Docker 上下文指向远程虚拟机，绑定挂载会读取虚拟机上的路径，容器里可能看不到笔记本上的源码。请加上虚拟机专用的 Compose 配置文件，将源码打包进镜像。

```bash
docker compose --env-file deploy/local/.env \
  -f deploy/local/docker-compose.yml \
  -f deploy/local/docker-compose.vm.yml up --build
```

本地开发环境会挂载源码仓库，在你编辑文件后重新加载前后端。Compose 会为当前项目创建命名卷，保存 PostgreSQL 数据、工作空间文件和依赖缓存。本地配置不使用发布镜像，也不启动 Caddy。由于默认启用的管理员终端可以在后端容器中打开 Shell，请勿将本地环境暴露到公网。

常用命令：

```bash
docker compose --env-file deploy/local/.env -f deploy/local/docker-compose.yml ps
docker compose --env-file deploy/local/.env -f deploy/local/docker-compose.yml logs -f backend frontend
docker compose --env-file deploy/local/.env -f deploy/local/docker-compose.yml down
```

如果要保留数据，请用 `down` 停止容器。执行 `down --volumes` 会删除当前 Compose 项目的数据卷，包括本地数据库、工作空间文件和依赖缓存。另一台发布主机上的数据不受影响。

`bash deploy/local/deploy.sh` 是主机模式的开发入口。它用 Compose 启动 PostgreSQL，执行同样的 expand 和 DBOS 步骤，然后在主机上运行 API 和前端，直到你中断它。这台主机需要事先装好后端和前端的工具链。希望整套服务都在容器里时，使用上面的 Compose 文件。

## 在 Kubernetes 上运行设备执行器

可在 Kubernetes 中运行一个已授权的 Linux 设备执行器，连接现有 AI Workforce 平台。daemon 主动连接平台的 WSS 端点，Pod 无需入站端口。平台继续管理会话、授权和模型调用。任务以 Pod 用户身份运行，应只派发你信任的任务。

1. 以设备所有者身份登录，通过 HTTPS 调用 `POST /api/local-execution/machines`，请求体可以是 `{"name":"k8s-worker-a"}`。返回的 `data.token` 和 `data.machine.id` 对应 `token` 和 `device-id`。用同一账号调用 `GET /api/auth/me`，将 `data.id` 转成字符串作为 `actor-id`。通过团队的密钥管理工具把这三项写入目标命名空间的 `awf-device` Secret，避免在日志或清单中记录 token。
2. 用 `aiworkforce-daemon` 仓库的 `2d52f1de45835675fd03ec3be3482de1da1be595` 修订构建镜像。下文的 `deploy/kubernetes/device.yaml` 也使用同一修订。将镜像推送到集群能拉取的仓库。

   ```sh
   docker build -t registry.example.com/aiworkforce-device-exec:example .
   docker push registry.example.com/aiworkforce-device-exec:example
   ```

3. 在 `deploy/kubernetes/device.yaml` 中替换镜像地址，把 `AWF_CONTROL_URL` 改成平台的 `wss://你的平台域名/api/daemon/v2/connect`。为两个 PVC 使用集群默认 StorageClass 或显式指定 StorageClass。状态卷须允许 UID `10001` 在 `/var/lib/awf` 下创建并拥有 `device` 目录。
4. 在 Secret 所在的命名空间应用清单。查看日志，并在平台确认设备在线后再发起会话。

   ```sh
   kubectl -n YOUR_NAMESPACE apply -f deploy/kubernetes/device.yaml
   kubectl -n YOUR_NAMESPACE logs deployment/awf-device
   ```

每台设备使用一个单副本 Deployment。增加第二台时，另行注册设备，在第二个命名空间准备独立的 Secret 和两块 PVC，再应用同一份 [daemon 清单](https://github.com/WeiJiLab/aiworkforce-daemon/blob/2d52f1de45835675fd03ec3be3482de1da1be595/deploy/kubernetes/device.yaml)。直接增加第一个 Deployment 的副本数会复用其身份和卷。

用设备所有者的账号新建两个普通 Claude Code 员工会话，在首条消息前分别选中两台设备。让两个会话在相同相对路径下写入不同标记并读回，和各自 Pod 中的文件核对。每台设备同时接纳一个活跃回合。选中的设备忙时，平台返回占用提示，即使另一台设备空闲也是如此。

`/workspace` 和 `/var/lib/awf` 使用各自的 PVC。Pod 重建时保留状态卷。若上次的执行没有确认停止，新的 Pod 会保留隔离状态并拒绝新租约。遇到这种情况，保留 journal 供排查。

在 daemon 源码仓库中运行 `python3 tests/kubernetes/test_lifecycle.py`，可在临时 k3d 集群复现执行、取消、租约到期、断线重连、驱逐和非正常退出后的隔离。这个测试使用 Pod 内的本地控制端。部署后在平台再发起一次简短的会话，验证实际 WSS 路由和设备鉴权。

配对完成后，可以[使用执行池](/zh-cn/worker/execution-pools/)，让回合排队等待可用设备。

## 网络与数据

| 留在部署上                                                    | 可能离开部署                                                         |
| ------------------------------------------------------------- | -------------------------------------------------------------------- |
| PostgreSQL 数据、工作空间文件、会话恢复点，以及认证和加密密钥 | 模型循环发给已配置模型端点的内容：提示、任务用到的文件内容、工具结果 |
| 发布代理的证书和数据库卷                                      | 数字员工对 MCP、代码托管站点，以及执行环境网络上其他工具的调用       |
| 设备执行器在那台电脑上的执行日志                              | 设备发回平台的工具结果；模型循环之后还可能把它们发给模型端点         |

发布部署应通过 HTTPS 提供服务。只信任这套部署自己的反向代理转发过来的头。不要把 PostgreSQL、私有执行控制路径和内部 Tool Bridge 入口做成公开 API。自动化 MCP 会检查允许的主机和来源，调用方仍然需要凭据和授权。细节见[安全与权限](/zh-cn/deployment/security/)。

设备执行器会主动连接平台并完成认证，因此浏览器无需访问设备的监听端口。命令从批准的工作目录开始运行，但也能访问主机用户有权访问的其他目录。

配置网络放行规则时，请以实际使用的端点为准，无需额外放行一组固定的供应商主机。即使 `/api/health/ready` 检查成功，如果后端无法连接模型或任务所需的 MCP 服务，任务也会失败。平台不提供统一的工具网络沙箱，请在 Shell 工具、插件 Hook 和 MCP 各自的运行环境中限制网络访问。

## 升级与恢复

本地栈在更新源码后，用同一条 `up --build` 再启动。需要同一套数据库时，保留 env 文件和数据卷。

发布路径在一台主机上原地更新。发布脚本停止应用、执行 expand 迁移，再启动新镜像。发布失败时会尝试恢复之前的镜像和配置。数据库会保留 expand 迁移，所以迁移必须兼容上一版应用。

启用自动化时，在发布前准备 DBOS 系统 schema。从发布 Compose 目录运行下面的命令，让 `backend` 服务使用本次发布镜像并连接发布所用的 PostgreSQL。使用与部署相同的 Compose 项目和环境。在约定的维护窗口内，用有权执行 DBOS DDL 的凭据运行迁移。

```bash
docker compose run --rm --no-deps backend python -m scripts.run_dbos_migrations migrate
docker compose run --rm --no-deps backend python -m scripts.run_dbos_migrations verify
```

发布脚本会执行只读验证。本地开发栈由本地入口在 API 启动前应用 DBOS 迁移。

测试和生产环境的发布流程会保留已有备份，但不会自动备份本次发布前的数据库和文件。运维人员可以单独运行备份脚本，并在恢复前验证备份是否可用。删除平台中的记录后，请核对备份和模型服务商保留的副本。

恢复计划应同时涵盖数据库、工作空间数据卷、认证密钥和加密密钥。恢复数据库时，必须使用原先加密其凭据的 `AIWORKFORCE_SECRET_ENCRYPTION_KEY`。若未经迁移就更换密钥，平台可能无法解密已保存的凭据。

`AIWORKFORCE_SESSION_CHECKPOINT_MAX_MIB` 限制每个会话的文件历史占用空间，默认值为 1024 MiB。估算主机磁盘用量时，请另行计入 Git 缓存和其他会话的历史记录。

升级后，请核对 `/api/version` 返回的版本是否与目标源码或镜像一致，再检查 `/api/health/ready` 并发起一次简短的会话，确认服务可用。

## 排查

| 现象                               | 先看什么                                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `live` 成功而 `ready` 失败         | 请先检查 PostgreSQL 连接，再查看后端日志，确认实例能否按部署角色提供服务。如果数据库迁移失败，请保留数据卷，按迁移错误排查。                |
| 两项健康检查都成功，任务仍然失败   | 模型通道、员工初始化和凭据。见[平台配置](/zh-cn/administration/configuration/)和[问题排查](/zh-cn/resources/troubleshooting/)。             |
| 界面、API 或数据库端口已被占用     | 修改 `deploy/local/.env` 里的 `FRONTEND_PORT`、`BACKEND_PORT` 或 `POSTGRES_PORT`，然后重新启动。                                            |
| 远程 Docker 主机上的源码目录是空的 | 加上 `deploy/local/docker-compose.vm.yml`。                                                                                                 |
| 登录页不能创建账号                 | 本地示例会打开账号创建。发布部署遵循它自己的运行配置。                                                                                      |
| 设备一直离线                       | 在浏览器中批准配对后，请到设备上检查执行器是否在线。运行 `aiworkforce-daemon status --json`。见[设备执行器 CLI](/zh-cn/integrations/cli/)。 |
| 改完之后已保存的密钥解不开         | 请核对加密密钥是否与数据库匹配，并恢复最初加密这些凭据时使用的密钥。                                                                        |

## 相关文档

- [运行时管理](/zh-cn/deployment/runtime-environments/)
- [安全与权限](/zh-cn/deployment/security/)
- [设备执行器 CLI](/zh-cn/integrations/cli/)
- [平台配置](/zh-cn/administration/configuration/)
- [问题排查](/zh-cn/resources/troubleshooting/)
