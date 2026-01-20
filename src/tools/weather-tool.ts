import { tool } from "ai";
import { z } from "zod";

export const displayWeather = tool({
	description: "展示天气信息",
	inputSchema: z.object({
		location: z.string().describe("位置"),
	}),
	outputSchema: z.object({
		weather: z.string().describe("天气"),
		temperature: z.number().describe("温度"),
		location: z.string().describe("位置"),
	}),
	execute: async ({ location }) => ({
		weather: "晴天",
		temperature: 25,
		location,
	}),
});
