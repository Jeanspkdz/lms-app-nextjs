import type { UIMessage } from "ai";
import type { RefObject } from "react";

import { AssistantMessage } from "./assistant-message";
import { AssistantError, AssistantThinkingIndicator } from "./assistant-response-status";

type AssistantConversationProps = {
  error: Error | undefined;
  isSubmitted: boolean;
  messages: UIMessage[];
  messagesEndRef: RefObject<HTMLDivElement | null>;
  onRetry: () => void;
};

export function AssistantConversation({
  error,
  isSubmitted,
  messages,
  messagesEndRef,
  onRetry,
}: AssistantConversationProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      {messages.map((message) => (
        <AssistantMessage key={message.id} message={message} />
      ))}

      {isSubmitted && <AssistantThinkingIndicator />}
      {error && <AssistantError onRetry={onRetry} />}

      <div ref={messagesEndRef} />
    </div>
  );
}
