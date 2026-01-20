"use client";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
	AssistantChatTransport,
	useChatRuntime,
} from "@assistant-ui/react-ai-sdk";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { Thread } from "@/components/assistant-ui/thread";
import { ConfirmDeleteFileToolUI } from "@/components/tool-ui/confirm-delete-file";
import { DeleteFileToolUI } from "@/components/tool-ui/delete-file";
import { WeatherToolUI } from "@/components/tool-ui/weather";
export default function Page() {
	const runtime = useChatRuntime({
		transport: new AssistantChatTransport({
			api: "/api/chat",
		}),
		sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
	});
	return (
		<AssistantRuntimeProvider runtime={runtime}>
			<div className="relative mx-auto size-full h-[90vh] max-w-4xl p-6">
				<Thread />
				<WeatherToolUI />
				<ConfirmDeleteFileToolUI />
				<DeleteFileToolUI />
			</div>
		</AssistantRuntimeProvider>
	);
}
