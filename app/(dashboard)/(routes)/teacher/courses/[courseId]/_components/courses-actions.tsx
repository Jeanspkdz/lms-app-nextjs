"use client";

import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { ConfirmModal } from "@/components/modals/confirm-modal";
import { Button } from "@/components/ui/button";
import { useConfettiStore } from "@/hooks/use-confetti-store";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";

interface CoursesActionsProps {
  disabled: boolean;
  courseId: string;
  isPublished: boolean;
}

export const CoursesActions = ({
  disabled,
  courseId,
  isPublished,
}: CoursesActionsProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const confetti = useConfettiStore()
  const router = useRouter();

  const onChangeChapterState = async (isPublished: boolean) => {
    try {
      setIsLoading(true);

      await axios.patch(
        `/api/courses/${courseId}/${isPublished ? "unpublish" : "publish"}`
      );
      toast.success(`Chapter ${isPublished ? "Unpublished" : "Published"}`);

      if(!isPublished) confetti.onOpen()

      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const onDelete = async () => {
    try {
      setIsLoading(true);

      await axios.delete(`/api/courses/${courseId}`);

      toast.success("Chapter Deleted");
      router.push(`/teacher/courses`);
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-x-2">
      <Button
        onClick={() => onChangeChapterState(isPublished)}
        disabled={disabled || isLoading}
        variant={"outline"}
        size={"sm"}
      >
        {isPublished ? "Unpublish" : "Publish"}
      </Button>

      <ConfirmModal onConfirm={onDelete}>
        <Button size={"sm"} disabled={isLoading}>
          <Trash className="h-4 w-4" />
        </Button>
      </ConfirmModal>
    </div>
  );
};
