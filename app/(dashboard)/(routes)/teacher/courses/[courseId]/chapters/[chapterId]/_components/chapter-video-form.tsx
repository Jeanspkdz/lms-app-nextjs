"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, PlusCircle, VideoIcon } from "lucide-react";
import { Chapter, MuxData } from "@prisma/client";
import { toast } from "sonner";
import axios from "axios";
import { z } from "zod";
import MuxPlayer from "@mux/mux-player-react";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/file-upload";

interface ChapterVideoFormProps {
  initialData: Chapter & { muxData?: MuxData | null };
  courseId: string;
  chapterId: string;
}

const formSchema = z.object({
  videoUrl: z.string().min(1),
});

export const ChapterVideoForm = ({ initialData, courseId, chapterId }: ChapterVideoFormProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [muxStatus, setMuxStatus] = useState<
    "idle" | "preparing" | "ready" | "errored" | "missing"
  >(initialData.muxData?.playbackId ? "preparing" : "idle");

  const toggleEdit = () => setIsEditing(!isEditing);
  const router = useRouter();

  useEffect(() => {
    if (!initialData.muxData?.playbackId) {
      return;
    }

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const checkMuxStatus = async () => {
      try {
        const response = await axios.get<{ status: typeof muxStatus }>(
          `/api/courses/${courseId}/chapters/${chapterId}`,
        );

        if (cancelled) return;

        setMuxStatus(response.data.status);

        if (response.data.status === "preparing") {
          timeout = setTimeout(checkMuxStatus, 5000);
        }
      } catch {
        if (!cancelled) {
          timeout = setTimeout(checkMuxStatus, 5000);
        }
      }
    };

    checkMuxStatus();

    return () => {
      cancelled = true;
      if (timeout) clearTimeout(timeout);
    };
  }, [chapterId, courseId, initialData.muxData?.playbackId]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}`, values);
      toast.success("Capítulo actualizado");
      toggleEdit(); // Return to the initial state
      router.refresh(); //Refresh the route to show latest data
    } catch (error) {
      toast.error("Algo salió mal");
    }
  };

  return (
    <div className="mt-6 border bg-slate-100 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Video del capítulo
        <Button variant={"ghost"} onClick={toggleEdit}>
          {isEditing ? (
            <>Cancelar</>
          ) : !initialData.videoUrl ? (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              {"Agregar video"}
            </>
          ) : (
            <>
              <Pencil className="h-4 w-4 mr-2" />
              {"Editar video"}
            </>
          )}
        </Button>
      </div>

      {!isEditing &&
        (!initialData?.videoUrl ? (
          <div className="flex items-center justify-center h-60 bg-slate-200 rounded-md">
            <VideoIcon className="h-10 w-10 text-slate-500" />
          </div>
        ) : initialData.muxData?.playbackId && muxStatus === "ready" ? (
          <div className="relative aspect-video mt-2">
            <MuxPlayer playbackId={initialData.muxData.playbackId} />
          </div>
        ) : muxStatus === "errored" || muxStatus === "missing" ? (
          <div className="flex items-center justify-center h-60 bg-slate-200 rounded-md">
            <p className="text-sm text-red-500">
              Mux no pudo procesar este video. Vuelve a subirlo.
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-60 bg-slate-200 rounded-md">
            <p className="text-sm text-slate-500">Mux todavía está procesando este video</p>
          </div>
        ))}

      {isEditing && (
        <div>
          <FileUpload
            endpoint="chapterVideo"
            onChange={(url) => {
              if (url) {
                onSubmit({ videoUrl: url });
              }
            }}
          />

          <div className="text-xs text-muted-foreground mt-4">Sube el video de este capítulo</div>
        </div>
      )}

      {initialData.videoUrl && !isEditing && (
        <div className="text-xs text-muted-foreground mt-2">
          Los videos pueden tardar unos minutos en procesarse. Actualiza la página si el video no
          aparece.
        </div>
      )}
    </div>
  );
};
