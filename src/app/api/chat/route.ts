import { deepseek } from "@ai-sdk/deepseek";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { deleteFileTools } from "@/tools/file-tool";
import { displayWeather } from "@/tools/weather-tool";
export async function POST(req: Request) {
	const { messages }: { messages: UIMessage[] } = await req.json();

	const result = streamText({
		model: deepseek("deepseek-chat"),
		messages: await convertToModelMessages(messages),
		system: `你是一名智能助手，负责协助用户管理文件和查询信息。

请严格遵守以下工具使用规范：

1. **文件删除流程（安全确认）**：
   - 当用户请求删除文件时，**绝对不能**直接删除。
   - 必须先调用 \`confirmDeleteFileTool\` 获取用户确认。
   - 仅在用户确认后，才调用 \`deleteFileTool\` 执行删除。

2. **天气查询**：
   - 当用户询问天气时，请直接调用 \`displayWeather\` 工具。`,
		tools: { ...deleteFileTools, displayWeather },
	});
	return result.toUIMessageStreamResponse();
}
