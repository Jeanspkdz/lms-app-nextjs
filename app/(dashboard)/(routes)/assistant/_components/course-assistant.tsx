"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";

import { AssistantComposer } from "./assistant-composer";
import { AssistantConversation } from "./assistant-conversation";
import { AssistantEmptyState } from "./assistant-empty-state";

export function CourseAssistant() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, stop, error, regenerate } = useChat({
    // transport,
  });

  const isStreaming = status === "submitted" || status === "streaming";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const submitMessage = (text: string) => {
    const value = text.trim();

    if (!value || isStreaming) return;

    sendMessage({ text: value });
    setInput("");
  };

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm">
      <div
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <AssistantEmptyState onSelectPrompt={submitMessage} />
        ) : (
          <AssistantConversation
            error={error}
            isSubmitted={status === "submitted"}
            messages={messages}
            messagesEndRef={messagesEndRef}
            onRetry={() => void regenerate()}
          />
        )}
      </div>

      <AssistantComposer
        input={input}
        isStreaming={isStreaming}
        onInputChange={setInput}
        onStop={stop}
        onSubmit={() => submitMessage(input)}
      />
    </section>
  );
}
