import { ArrowUp, CircleStop } from "lucide-react";
import type { SubmitEvent } from "react";

import { Button } from "@/components/ui/button";

type AssistantComposerProps = {
  input: string;
  isStreaming: boolean;
  onInputChange: (value: string) => void;
  onStop: () => void;
  onSubmit: () => void;
};

export function AssistantComposer({
  input,
  isStreaming,
  onInputChange,
  onStop,
  onSubmit,
}: AssistantComposerProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <footer className="shrink-0 border-t bg-background p-3 sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border bg-card p-2 shadow-sm focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-100"
      >
        <label htmlFor="course-assistant-input" className="sr-only">
          Haz una pregunta sobre los cursos
        </label>
        <textarea
          id="course-assistant-input"
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
          placeholder="Pregunta por cursos, precios o temas..."
          rows={1}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
        />
        {isStreaming ? (
          <Button
            type="button"
            size="icon"
            variant="outline"
            onClick={onStop}
            aria-label="Detener respuesta"
            className="shrink-0 rounded-xl"
          >
            <CircleStop className="size-4" />
          </Button>
        ) : (
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            aria-label="Enviar mensaje"
            className="shrink-0 rounded-xl bg-sky-600 hover:bg-sky-700"
          >
            <ArrowUp className="size-4" />
          </Button>
        )}
      </form>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Las recomendaciones se basan en los cursos publicados.
      </p>
    </footer>
  );
}
