"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import MuxPlayer from "@mux/mux-player-react";
import { Loader2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useConfettiStore } from "@/hooks/use-confetti-store";
import { toast } from "sonner";

interface VideoPlayerProps {
  playbackId: string;
  courseId: string;
  chapterId: string;
  nextChapterId?: string;
  isLocked: boolean;
  completeOnEnd: boolean;
  title: string;
}

export const VideoPlayer = ({
  playbackId,
  chapterId,
  completeOnEnd,
  courseId,
  isLocked,
  nextChapterId,
  title,
}: VideoPlayerProps) => {
  const [isReady, setIsReady] = useState(false);

  const router = useRouter();
  const confetti = useConfettiStore();

  const onChapterEnd = async () => {
    try {
      if (completeOnEnd) {
        await axios.put(
          `/api/courses/${courseId}/chapters/${chapterId}/progress`,
          {
            isCompleted: true,
          }
        );

        if (nextChapterId) {
          router.push(`/courses/${courseId}/chapters/${nextChapterId}`);
        }

        if (!nextChapterId) {
          confetti.onOpen();
        }

        toast.success("Progress Updated");
        router.refresh();
      }
    } catch (error) {
      toast.error("Something Went Wrong");
    }
  };

  return (
    <div className="aspect-video relative">
      {!isReady && !isLocked && (
        <div className="flex items-center justify-center bg-slate-800 w-full h-full">
          <Loader2 className="h-8 w-8 animate-spin text-secondary" />
        </div>
      )}
      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800 flex-col gap-y-2 text-secondary">
          <Lock className="h-8 w-8" />
          <p className="text-sm">This Chapter is locked</p>
        </div>
      )}
      {!isLocked && (
        <MuxPlayer
          title={title}
          className={cn(!isReady && "hidden")}
          onCanPlay={() => setIsReady(true)}
          onEnded={() => {
            onChapterEnd();
          }}
          autoPlay
          playbackId={playbackId}
        />
      )}
    </div>
  );
};
