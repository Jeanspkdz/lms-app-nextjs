import type { UIMessage } from "ai";
import { Bot, UserRound } from "lucide-react";
import { Streamdown } from "streamdown";

import { cn } from "@/lib/utils";

type AssistantMessageProps = {
  message: UIMessage;
};

export function AssistantMessage({ message }: AssistantMessageProps) {
  const isUser = message.role === "user";

  return (
    <article className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-slate-900 text-white" : "bg-sky-100 text-sky-700",
        )}
      >
        {isUser ? <UserRound className="size-4" /> : <Bot className="size-4" />}
      </div>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6",
          isUser
            ? "rounded-tr-sm bg-slate-900 text-white"
            : "rounded-tl-sm border bg-card text-card-foreground",
        )}
      >
        {message.parts.map((part, index) =>
          part.type === "text" ? (
            <Streamdown key={`${message.id}-${index}`} className="whitespace-pre-wrap">
              {part.text}
            </Streamdown>
          ) : null,
        )}
      </div>
    </article>
  );
}
