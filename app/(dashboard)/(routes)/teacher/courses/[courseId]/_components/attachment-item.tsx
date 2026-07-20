"use client";

import { Attachment } from "@prisma/client";
import axios from "axios";
import { File, Loader, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface AttachmentItemProps {
  attachment: Attachment;
  courseId: string;
}

export default function AttachmentItem({ attachment, courseId }: AttachmentItemProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onDelete = async (attachmentId: string) => {
    try {
      setIsLoading(true);
      await axios.delete(`/api/courses/${courseId}/attachments/${attachmentId}`);
      toast.success("Archivo adjunto eliminado");
      router.refresh();
    } catch (error) {
      toast.error("Algo salió mal");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center p-3 w-full bg-sky-100 border-sky-200 border text-sky-700 rounded-md">
      <File className="h-4 w-4 mr-2 shrink-0" />
      <p className="text-xs line-clamp-1">{attachment.name}</p>

      {isLoading ? (
        <div className="ml-auto">
          <Loader className="h-4 w-4 animate-spin" />
        </div>
      ) : (
        <button
          className="ml-auto hover:opacity-75 transition-opacity"
          onClick={() => {
            onDelete(attachment.id);
          }}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
