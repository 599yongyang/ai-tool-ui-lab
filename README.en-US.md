# AI SDK Chat - Custom Tool UI and HITL Interaction Examples

This project is a modern AI chat application built with **Next.js 15** and the **Vercel AI SDK**.

It focuses on demonstrating how to implement **Custom Tool UI** and **Human-in-the-Loop (HITL)** interaction patterns using two different frontend UI approaches:

1.  **AI Elements**: Built using the native `useChat` hook from Vercel AI SDK (`@ai-sdk/react`) and custom components.
2.  **Assistant UI**: Built using the specialized `@assistant-ui/react` library.

## 🚀 Comparison of Dual UI Implementations

The project provides two independent pages under `src/app/(dashboard)`, each showcasing a different implementation method.

### Approach 1: AI Elements (Based on @ai-sdk/react)

This is a UI manually constructed using the standard React Hooks (`useChat`) provided by the Vercel AI SDK.

*   **Access Path**: `/ai-elements`
*   **Core Code**: [src/app/(dashboard)/ai-elements/page.tsx](src/app/(dashboard)/ai-elements/page.tsx)
*   **Features**:
    *   Uses `useChat` for state management.
    *   Manually handles the rendering logic for `tool-call` and `tool-result`.
    *   Components are located in `src/components/ai-elements`, providing a highly customizable set of chat interface components.
    *   **HITL Implementation**: Within the message rendering loop, specific tool calls (e.g., `tool-confirmDeleteFileTool`) are intercepted to manually render the `<ConfirmAlert />` component.

### Approach 2: Assistant UI (Based on @assistant-ui/react)

This approach uses the `assistant-ui` library, which provides a higher-level abstraction over the AI SDK.

*   **Access Path**: `/assistant-ui`
*   **Core Code**: [src/app/(dashboard)/assistant-ui/page.tsx](src/app/(dashboard)/assistant-ui/page.tsx)
*   **Features**:
    *   Uses `AssistantRuntimeProvider` and `useChatRuntime`.
    *   UI components are highly encapsulated (`<Thread />`), making development faster.
    *   **HITL Implementation**: Tool UI components (e.g., `ConfirmDeleteFileToolUI`) are defined via `makeAssistantToolUI` and automatically integrated into the runtime.

## 💡 Core Feature Demonstrations

Regardless of the UI approach, the backend logic remains consistent and implements the following core features:

### 1. Custom Tool UI
Renders the results of AI tool calls as interactive React components instead of plain text.
*   **Example**: A weather query tool that returns a polished card containing real-time data and dynamic icons.
*   **Backend Definition**: [src/app/api/chat/route.ts](src/app/api/chat/route.ts)

### 2. Human-in-the-Loop (HITL) Interaction
Introduces a manual confirmation mechanism for sensitive operations, such as deleting files.
*   **Workflow**: User requests deletion $\rightarrow$ AI attempts to call tool $\rightarrow$ System intercepts and requests confirmation $\rightarrow$ User clicks confirm $\rightarrow$ Deletion is executed.
*   **Logic Implementation**: [src/tools/file-tool.ts](src/tools/file-tool.ts)

### For the full interaction effect, please refer to the Trip Buddy project demo video: [Click to view video](https://www.bilibili.com/video/BV1QfrWBsE2z)

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **AI Engine**: [Vercel AI SDK](https://sdk.vercel.ai/docs) + [DeepSeek V3](https://www.deepseek.com/)
- **UI Solutions**:
    - **@ai-sdk/react**: Official React Hooks from Vercel.
    - **@assistant-ui/react**: An advanced UI library specifically built for AI chat.

## 🏁 Quick Start

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and enter your `DEEPSEEK_API_KEY`.

### 3. Run the Project
```bash
pnpm dev
```
Visit [http://localhost:3000](http://localhost:3000) to see the home page.

## 📂 Project Structure

```
src/
├── app/
│   ├── (dashboard)/
│   │   ├── ai-elements/    # Approach 1: AI Elements page
│   │   └── assistant-ui/   # Approach 2: Assistant UI page
│   └── api/chat/           # Shared backend AI processing logic
├── components/
│   ├── ai-elements/        # UI components specific to AI Elements
│   ├── assistant-ui/       # Component configurations specific to Assistant UI
│   ├── tool-ui/            # General tool UI components (Weather, File Delete)
│   └── ui/                 # Base UI components
├── lib/                    # Utility functions
└── tools/                  # AI tool definitions (Core business logic)
```
