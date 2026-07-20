import { Compass, Sparkles } from "lucide-react";

const suggestedPrompts = [
  "¿Qué curso me recomiendas para aprender programación?",
  "Muéstrame cursos por menos de $40",
  "Quiero aprender una habilidad creativa",
  "¿Qué cursos ofrecen una vista previa gratuita?",
];

type AssistantEmptyStateProps = {
  onSelectPrompt: (prompt: string) => void;
};

export function AssistantEmptyState({ onSelectPrompt }: AssistantEmptyStateProps) {
  return (
    <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center py-6 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
        <Compass className="size-8" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight">¿Qué te gustaría aprender?</h2>
      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
        Pregunta por temas, precios o niveles. El asistente utilizará el catálogo actual para
        ayudarte a elegir.
      </p>

      <div className="mt-7 grid w-full gap-2 sm:grid-cols-2">
        {suggestedPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelectPrompt(prompt)}
            className="rounded-xl border bg-card p-3 text-left text-sm transition hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Sparkles className="mb-2 size-4 text-sky-600" />
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
