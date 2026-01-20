"use client";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputBody,
  PromptInputHeader,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Loader } from "@/components/ai-elements/loader";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";
import {
  ConfirmAlert,
  ErrorAlert,
  LoadingAlert,
  SuccessAlert,
} from "@/components/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, MapPin, Sun } from "lucide-react";

const suggestions = ["获取北京天气", "帮我删除test.txt 文件"];

export default function Page() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, addToolOutput } = useChat();
  const handleSubmit = (message: PromptInputMessage) => {
    const hasText = Boolean(message.text);
    if (!hasText) {
      return;
    }
    sendMessage({
      text: message.text || "Sent with attachments",
    });
    setInput("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage({
      text: suggestion,
    });
    setInput("");
  };
  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full h-[90vh] ">
      <div className="flex flex-col h-full">
        <Conversation className="h-full">
          <ConversationContent>
            {messages.map((message) => (
              <div key={message.id}>
                {message.parts.map((part, i) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <Message key={`${message.id}-${i}`} from={message.role}>
                          <MessageContent>
                            <MessageResponse>{part.text}</MessageResponse>
                          </MessageContent>
                        </Message>
                      );
                    case "tool-confirmDeleteFileTool":
                      const inputData = part.input as { fileName: string };
                      return (
                        <div key={`${message.id}-${i}`}>
                          {part.state === "input-available" && (
                            <ConfirmAlert
                              title={`确定要删除文件“${inputData.fileName}”吗？`}
                              onCancel={async () => {
                                await addToolOutput({
                                  toolCallId: part.toolCallId,
                                  tool: "confirmDeleteFileTool",
                                  output: false,
                                });
                                sendMessage();
                              }}
                              onConfirm={async () => {
                                await addToolOutput({
                                  toolCallId: part.toolCallId,
                                  tool: "confirmDeleteFileTool",
                                  output: true,
                                });
                                sendMessage();
                              }}
                            />
                          )}
                        </div>
                      );
                    case "tool-deleteFileTool":
                      return (
                        <>
                          {part.state === "input-streaming" && (
                            <LoadingAlert title="删除中..." />
                          )}
                          {part.state === "output-available" && (
                            <>
                              {part.output ? (
                                <SuccessAlert title="删除成功" />
                              ) : (
                                <ErrorAlert title="删除失败" />
                              )}
                            </>
                          )}
                        </>
                      );
                    case "tool-displayWeather":
                  
                      return (
                        <>
                          {part.state === "input-available" && (
                            <LoadingAlert title="获取天气中..." />
                          )}

                          {part.state === "output-available" && (
                            <Card className="w-full max-w-[300px] bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
                              <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-2 text-base font-medium">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  {part.output.location}
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="flex items-center justify-between gap-4">
                                <div>
                                  <span className="text-sm text-muted-foreground">
                                    当前气温
                                  </span>
                                  <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-4xl font-bold">
                                      {part.output.temperature}
                                    </span>
                                    <span className="text-xl text-muted-foreground">
                                      °C
                                    </span>
                                  </div>
                                </div>
                                <div className="flex flex-col items-end">
                                  <Sun className="h-10 w-10 text-orange-500" />
                                  <Badge className="mt-2 px-2 py-0.5 text-xs">
                                    {part.output.weather}
                                  </Badge>
                                </div>
                              </CardContent>
                            </Card>
                          )}
                          {part.state === "output-error" && (
                            <ErrorAlert title="获取天气失败" />
                          )}
                        </>
                      );
                    default:
                      return null;
                  }
                })}
              </div>
            ))}
            {status === "submitted" && <Loader />}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
        <Suggestions>
          {suggestions.map((suggestion) => (
            <Suggestion
              key={suggestion}
              onClick={handleSuggestionClick}
              suggestion={suggestion}
            />
          ))}
        </Suggestions>
        <PromptInput
          onSubmit={handleSubmit}
          className="mt-4"
          globalDrop
          multiple
        >
          <PromptInputHeader>
            <PromptInputAttachments>
              {(attachment) => <PromptInputAttachment data={attachment} />}
            </PromptInputAttachments>
          </PromptInputHeader>
          <PromptInputBody>
            <PromptInputTextarea
              placeholder=""
              onChange={(e) => setInput(e.target.value)}
              value={input}
            />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools></PromptInputTools>
            <PromptInputSubmit disabled={!input && !status} status={status} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
