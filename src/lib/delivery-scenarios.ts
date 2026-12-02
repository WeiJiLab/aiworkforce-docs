export type DeliveryScenario = "mobile" | "desktop" | "web" | "api";

type FlowStep = {
  description: string;
  artifact: string;
  example: string;
};

type ScenarioExample = {
  card: FlowStep;
  verify: FlowStep;
  review: FlowStep;
};

const examples: Record<
  "en" | "zh-cn",
  Record<DeliveryScenario, ScenarioExample>
> = {
  en: {
    mobile: {
      card: {
        description:
          "Agree that an item added to the shopping list must survive an app restart.",
        artifact: "Delivery card",
        example: "Save Milk × 2 on Android",
      },
      verify: {
        description:
          "Install the candidate on the emulator, add the item, then reopen the app and inspect the list.",
        artifact: "Android Emulator · Shopping list",
        example: "Milk × 2 is still in the list",
      },
      review: {
        description:
          "Compare the screenshot with the expected list and confirm which build was tested.",
        artifact: "Evidence on the card",
        example: "Candidate build + screenshot after restart",
      },
    },
    desktop: {
      card: {
        description:
          "Agree that the editor should remember the Word wrap setting after the Settings window closes.",
        artifact: "Delivery card",
        example: "Keep Word wrap enabled",
      },
      verify: {
        description:
          "In an employee session bound to the Mac Worker, use Computer Use to toggle the setting, reopen Settings, and inspect the window again.",
        artifact: "macOS · Authorized editor window",
        example: "Word wrap is still on",
      },
      review: {
        description:
          "Bring the observed result back to the card so a reviewer can accept it or ask for changes.",
        artifact: "Evidence on the card",
        example: "Candidate build + observed setting after reopening",
      },
    },
    web: {
      card: {
        description:
          "Agree that an administrator can choose the Viewer role when inviting someone.",
        artifact: "Delivery card",
        example: "Invite a workspace Viewer",
      },
      verify: {
        description:
          "Open the candidate preview in Browser mode, send a test invitation, and check the invitations list.",
        artifact: "Browser · Workspace invitations",
        example: "Pending invitation · Viewer",
      },
      review: {
        description:
          "Check that the evidence comes from the preview and shows the role persisted with the invitation.",
        artifact: "Evidence on the card",
        example: "Preview URL + screenshot of the Viewer invitation",
      },
    },
    api: {
      card: {
        description:
          "Agree that an authorized caller can fetch an order and see its current status.",
        artifact: "Delivery card",
        example: "Return the current order status",
      },
      verify: {
        description:
          "Start the candidate in a test environment, request a known order, and compare the response with the contract.",
        artifact: "Test service · GET /orders/42",
        example: '200 OK · {"status":"shipped"}',
      },
      review: {
        description:
          "Check the response against the contract and confirm which revision ran in the test environment.",
        artifact: "Evidence on the card",
        example: "Candidate revision + test request and response",
      },
    },
  },
  "zh-cn": {
    mobile: {
      card: {
        description:
          "约定购物清单新增商品后，即使重启应用，商品和数量也应保留。",
        artifact: "交付卡片",
        example: "在 Android 上保存「牛奶 × 2」",
      },
      verify: {
        description:
          "在模拟器上安装候选版本，新增商品，再重新打开应用查看清单。",
        artifact: "Android 模拟器 · 购物清单",
        example: "清单里仍有「牛奶 × 2」",
      },
      review: {
        description: "对照截图和预期清单，并核对测试使用的构建版本。",
        artifact: "卡片证据",
        example: "候选构建 + 重启后的截图",
      },
    },
    desktop: {
      card: {
        description: "约定关闭设置窗口后，编辑器仍应记住自动换行选项。",
        artifact: "交付卡片",
        example: "保留自动换行设置",
      },
      verify: {
        description:
          "在绑定 Mac Worker 的员工会话里，用 Computer Use 打开自动换行，重新打开设置并观察窗口。",
        artifact: "macOS · 已授权的编辑器窗口",
        example: "自动换行仍为开启",
      },
      review: {
        description: "把实际观察结果带回卡片，由审阅人决定通过还是退回修改。",
        artifact: "卡片证据",
        example: "候选构建 + 重开设置后的观察结果",
      },
    },
    web: {
      card: {
        description: "约定管理员邀请成员时可以选择「查看者」角色。",
        artifact: "交付卡片",
        example: "邀请工作区查看者",
      },
      verify: {
        description:
          "在 Browser 模式打开候选预览，发送测试邀请，再查看邀请列表。",
        artifact: "浏览器 · 工作区邀请",
        example: "待接受 · 查看者",
      },
      review: {
        description: "核对证据来自候选预览，并确认邀请保留了所选角色。",
        artifact: "卡片证据",
        example: "预览地址 + 查看者邀请截图",
      },
    },
    api: {
      card: {
        description: "约定已获授权的调用方可以查询订单并看到当前状态。",
        artifact: "交付卡片",
        example: "返回订单当前状态",
      },
      verify: {
        description:
          "在测试环境启动候选版本，请求一笔已知订单，对照接口契约检查响应。",
        artifact: "测试服务 · GET /orders/42",
        example: '200 OK · {"status":"shipped"}',
      },
      review: {
        description: "按接口契约审阅响应，并核对测试环境使用的代码版本。",
        artifact: "卡片证据",
        example: "候选提交 + 测试请求与响应",
      },
    },
  },
};

export function deliveryScenarioExample(
  scenario: DeliveryScenario,
  zh: boolean,
) {
  return examples[zh ? "zh-cn" : "en"][scenario];
}
