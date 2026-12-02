export type DeliveryScenario = "mobile" | "desktop" | "web" | "api";

type FlowStep = {
  description: string;
  artifact: string;
  example: string;
};

type ScenarioExample = {
  worker: string;
  dispatch: FlowStep;
  execute: FlowStep;
  evidence: FlowStep;
};

export const deliveryScenarioExamples: Record<
  "en" | "zh-cn",
  Record<DeliveryScenario, ScenarioExample>
> = {
  en: {
    mobile: {
      worker: "Android Emulator",
      dispatch: {
        description:
          "The delivery board sends the candidate build ID and the persistence check to a per-card verification lane bound to the simulator Worker.",
        artifact: "Board · Verification lane",
        example: "Check that Milk × 2 survives an app restart",
      },
      execute: {
        description:
          "The employee adds the item through the paired Worker. After the test environment restarts the app, the employee checks the list through the same Worker.",
        artifact: "Worker · Android Emulator",
        example: "Milk × 2 remains in the list",
      },
      evidence: {
        description:
          "The lane records the result for the card. A reviewer checks that the screenshot comes from the candidate build.",
        artifact: "Card evidence",
        example: "Candidate build + simulator + screenshot after restart",
      },
    },
    desktop: {
      worker: "macOS · Computer Use",
      dispatch: {
        description:
          "Take the candidate build and the Word wrap check from the card into a Claude Code employee session. Select the paired Mac for that session.",
        artifact: "Employee session · Execution location",
        example: "Mac Worker paired for the editor",
      },
      execute: {
        description:
          "The Mac Worker performs the input inside the authorized editor window. The employee reopens Settings and obtains a fresh observation.",
        artifact: "Worker · Authorized app window",
        example: "Word wrap is still on after reopening Settings",
      },
      evidence: {
        description:
          "Bring the session result back to the card. A reviewer compares the newly observed setting with the acceptance criterion.",
        artifact: "Card evidence",
        example: "Candidate build + Mac and app + observed setting",
      },
    },
    web: {
      worker: "Chromium · Browser Host",
      dispatch: {
        description:
          "Take the internal preview URL and the invitation check from the card into an employee session. Select a paired Worker with Browser Host.",
        artifact: "Employee session · Execution location",
        example: "Network access to the approved preview origin",
      },
      execute: {
        description:
          "Browser Host opens the preview in Chromium on that Worker. The employee sends a test invitation and checks the role in the invitations list.",
        artifact: "Worker · Chromium preview",
        example: "Pending invitation · Viewer",
      },
      evidence: {
        description:
          "Bring the session result back to the card. A reviewer checks the candidate URL and that the invitation kept the selected role.",
        artifact: "Card evidence",
        example: "Candidate preview URL + invitation screenshot",
      },
    },
    api: {
      worker: "Commands · Private test network",
      dispatch: {
        description:
          "A custom per-card lane assigns the service contract check to an employee and binds the lane to a paired Worker in Command execution mode.",
        artifact: "Board · Custom lane",
        example: "Check the order response on the test service",
      },
      execute: {
        description:
          "The Worker runs the test command from its authorized checkout, using the host's access to the private test service.",
        artifact: "Worker · GET /orders/42",
        example: '200 OK · {"status":"shipped"}',
      },
      evidence: {
        description:
          "Record the response and exit status for the card. A reviewer checks the service contract against the exact revision that was tested.",
        artifact: "Card evidence",
        example: "Candidate revision + test command + response",
      },
    },
  },
  "zh-cn": {
    mobile: {
      worker: "Android 模拟器",
      dispatch: {
        description:
          "交付看板将候选构建编号与数据保留检查交给绑定了模拟器 Worker 的按卡验收泳道。",
        artifact: "看板 · 验收泳道",
        example: "检查重启后是否仍有「牛奶 × 2」",
      },
      execute: {
        description:
          "员工通过配对的 Worker 添加商品。测试环境重启应用后，员工再通过同一 Worker 查看清单。",
        artifact: "Worker · Android 模拟器",
        example: "清单里仍有「牛奶 × 2」",
      },
      evidence: {
        description:
          "泳道记录这张卡的验证结果。审阅人核对截图来自哪一个候选版本。",
        artifact: "卡片证据",
        example: "候选构建 + 模拟器 + 重启后的截图",
      },
    },
    desktop: {
      worker: "macOS · Computer Use",
      dispatch: {
        description:
          "将卡片上的候选构建和自动换行检查交给 Claude Code 员工，并在会话里选择已配对的 Mac。",
        artifact: "员工会话 · 执行位置",
        example: "已为编辑器单独配对的 Mac Worker",
      },
      execute: {
        description:
          "Mac Worker 在已授权的编辑器窗口里发送输入。员工重新打开设置并获取最新的窗口观察。",
        artifact: "Worker · 已授权的应用窗口",
        example: "重新打开设置后，自动换行仍然开启",
      },
      evidence: {
        description:
          "将会话结果带回卡片，由审阅人对照验收标准检查重新观察到的状态。",
        artifact: "卡片证据",
        example: "候选构建 + Mac 与应用 + 实际观察结果",
      },
    },
    web: {
      worker: "Chromium · Browser Host",
      dispatch: {
        description:
          "将卡片上的内网预览地址和邀请流程交给员工，在会话里选用已安装 Browser Host 的配对 Worker。",
        artifact: "员工会话 · 执行位置",
        example: "能访问已获授权的预览站点",
      },
      execute: {
        description:
          "Browser Host 在这台 Worker 上启动 Chromium 并打开预览。员工发送测试邀请，再查看邀请列表中的角色。",
        artifact: "Worker · Chromium 预览窗口",
        example: "待接受 · 查看者",
      },
      evidence: {
        description:
          "将会话结果带回卡片，由审阅人核对候选预览地址和邀请保留的角色。",
        artifact: "卡片证据",
        example: "候选预览地址 + 邀请截图",
      },
    },
    api: {
      worker: "命令执行 · 内网测试环境",
      dispatch: {
        description:
          "自定义按卡泳道把契约检查交给数字员工，并通过「命令执行」模式绑定已配对的 Worker。",
        artifact: "看板 · 自定义泳道",
        example: "检查测试服务返回的订单状态",
      },
      execute: {
        description:
          "Worker 在已授权的代码工作区运行测试命令，通过本机网络访问内网测试服务。",
        artifact: "Worker · GET /orders/42",
        example: '200 OK · {"status":"shipped"}',
      },
      evidence: {
        description:
          "在卡片记录响应和退出状态。审阅人核对测试所用的具体版本，并按契约检查响应。",
        artifact: "卡片证据",
        example: "候选提交 + 测试命令 + 响应",
      },
    },
  },
};
