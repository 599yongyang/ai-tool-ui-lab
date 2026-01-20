import { type ToolSet, tool } from "ai";
import { z } from "zod";

const confirmDeleteFileTool = tool({
	description: "确认用户是否要删除文件",
	inputSchema: z.object({ fileName: z.string() }),
	outputSchema: z.boolean(),
});

const deleteFileTool = tool({
	description: "删除文件",
	inputSchema: z.object({ fileName: z.string() }),
	outputSchema: z.boolean(),
	execute: async ({ fileName }) => {
		console.log(`正在删除文件- ${fileName}`);
		return true;
	},
});

export const deleteFileTools = {
	confirmDeleteFileTool,
	deleteFileTool,
} satisfies ToolSet;
