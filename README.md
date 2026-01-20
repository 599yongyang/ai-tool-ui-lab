# AI SDK Chat - 自定义工具 UI 与 HITL 交互示例

本项目是一个基于 **Next.js 15**、**Vercel AI SDK** 构建的现代化 AI 聊天应用。

它重点展示了如何通过两种不同的前端 UI 方案来实现 **自定义工具 UI (Custom Tool UI)** 和 **Human-in-the-Loop (HITL)** 交互模式：

1.  **AI Elements**: 基于 Vercel AI SDK (`@ai-sdk/react`) 的原生 `useChat` 钩子与自定义组件构建。
2.  **Assistant UI**: 使用专用的 `@assistant-ui/react` 库构建。

## 🚀 双 UI 实现方案对比

本项目在 `src/app/(dashboard)` 下提供了两个独立的页面，分别展示了两种不同的实现方式。

### 方案 1: AI Elements (基于 @ai-sdk/react)

这是基于 Vercel AI SDK 提供的标准 React Hooks (`useChat`) 手动构建的 UI。

*   **访问路径**: `/ai-elements`
*   **核心代码**: [src/app/(dashboard)/ai-elements/page.tsx](src/app/(dashboard)/ai-elements/page.tsx)
*   **特点**:
    *   使用 `useChat` 管理状态。
    *   手动处理 `tool-call` 和 `tool-result` 的渲染逻辑。
    *   组件位于 `src/components/ai-elements`，提供了高度定制化的聊天界面组件库。
    *   **HITL 实现**: 在消息渲染循环中，拦截特定工具调用（如 `tool-confirmDeleteFileTool`），手动渲染 `<ConfirmAlert />` 组件。

### 方案 2: Assistant UI (基于 @assistant-ui/react)

这是使用 `assistant-ui` 库构建的方案，它对 AI SDK 进行了更高层的封装。

*   **访问路径**: `/assistant-ui`
*   **核心代码**: [src/app/(dashboard)/assistant-ui/page.tsx](src/app/(dashboard)/assistant-ui/page.tsx)
*   **特点**:
    *   使用 `AssistantRuntimeProvider` 和 `useChatRuntime`。
    *   UI 组件高度封装（`<Thread />`），开发更简便。
    *   **HITL 实现**: 通过 `makeAssistantToolUI` 定义工具 UI 组件（如 `ConfirmDeleteFileToolUI`），并自动集成到运行时中。

## 💡 核心功能演示

无论哪种 UI 方案，后端逻辑是一致的，都实现了以下核心功能：

### 1. 自定义工具 UI (Custom Tool UI)
将 AI 工具的调用结果渲染为交互式的 React 组件（而非纯文本）。
*   **示例**: 天气查询工具，返回包含实时数据和动态图标的精美卡片。
*   **后端定义**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

### 2. Human-in-the-Loop (HITL) 交互
对于删除文件等敏感操作，引入人工确认机制。
*   **流程**: 用户请求删除 -> AI 尝试调用 -> 系统拦截并要求确认 -> 用户点击确认 -> 执行删除。
*   **逻辑实现**: [src/tools/file-tool.ts](src/tools/file-tool.ts)



### 完整交互效果可参考Trip Buddy项目演示视频：[点击查看视频](https://www.bilibili.com/video/BV1QfrWBsE2z)

## 🛠️ 技术栈

- **框架**: [Next.js 15](https://nextjs.org/) (App Router)
- **AI 引擎**: [Vercel AI SDK](https://sdk.vercel.ai/docs) + [DeepSeek V3](https://www.deepseek.com/)
- **UI 方案**:
    - **@ai-sdk/react**: Vercel 官方的 React Hooks。
    - **@assistant-ui/react**: 专为 AI 聊天打造的高级 UI 库。


## 🏁 快速开始

### 1. 安装依赖
```bash
pnpm install
```

### 2. 配置环境变量
复制 `.env.example` 为 `.env` 并填入 `DEEPSEEK_API_KEY`。

### 3. 运行项目
```bash
pnpm dev
```
访问 [http://localhost:3000](http://localhost:3000) 即可看到主页。

## 📂 项目结构

```
src/
├── app/
│   ├── (dashboard)/
│   │   ├── ai-elements/    # 方案1: AI Elements 页面
│   │   └── assistant-ui/   # 方案2: Assistant UI 页面
│   └── api/chat/           # 共享的后端 AI 处理逻辑
├── components/
│   ├── ai-elements/        # AI Elements 专用 UI 组件
│   ├── assistant-ui/       # Assistant UI 专用组件配置
│   ├── tool-ui/            # 通用工具 UI 组件 (Weather, File Delete)
│   └── ui/                 # 基础 UI 组件
├── lib/                    # 工具函数
└── tools/                  # AI 工具定义 (核心业务逻辑)
```
