import { Bot, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AssistantThinkingIndicator() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <div className="flex size-9 items-center justify-center rounded-full bg-sky-100 text-sky-700">
        <Bot className="size-4" />
      </div>
      <span className="flex gap-1">
        <span className="size-1.5 animate-bounce rounded-full bg-sky-500" />
        <span className="size-1.5 animate-bounce rounded-full bg-sky-500 [animation-delay:120ms]" />
        <span className="size-1.5 animate-bounce rounded-full bg-sky-500 [animation-delay:240ms]" />
      </span>
    </div>
  );
}

type AssistantErrorProps = {
  onRetry: () => void;
};

export function AssistantError({ onRetry }: AssistantErrorProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <p className="font-medium">No pudimos obtener una respuesta.</p>
      <p className="mt-1 text-red-600">Verifica que el endpoint POST /api/chat esté disponible.</p>
      <Button type="button" variant="outline" size="sm" className="mt-3 bg-white" onClick={onRetry}>
        <RefreshCw className="mr-2 size-4" />
        Reintentar
      </Button>
    </div>
  );
}
