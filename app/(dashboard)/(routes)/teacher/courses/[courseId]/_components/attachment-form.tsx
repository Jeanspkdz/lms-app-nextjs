"use client";

import { Attachment, Course, Prisma } from "@prisma/client";
import axios from "axios";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { File, ImageIcon, Pencil, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FileUpload } from "@/components/file-upload";
import AttachmentItem from "./attachment-item";

interface AttachmentFormProps {
  initialData: Course & { attachments: Attachment[] };
  courseId: string;
}

const formSchema = z.object({
  url: z.string().min(1),
});

export const AttachmentForm = ({ initialData, courseId }: AttachmentFormProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const toggleEdit = () => setIsEditing(!isEditing);
  const router = useRouter();

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.post(`/api/courses/${courseId}/attachments`, values);
      toast.success("Curso actualizado");
      toggleEdit(); // Return to the initial state
      router.refresh(); //Refresh the route to show latest data
    } catch (error) {
      toast.error("Ocurrió un error");
    }
  };

  return (
    <div className="mt-6 border bg-slate-100 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Archivos adjuntos del curso
        <Button variant={"ghost"} onClick={toggleEdit}>
          {isEditing ? (
            <>Cancelar</>
          ) : (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              {"Agregar un archivo"}
            </>
          )}
        </Button>
      </div>

      {!isEditing && (
        <>
          {initialData.attachments.length === 0 ? (
            <p className="text-slate-500 text-sm italic mt-2">Aún no hay archivos adjuntos</p>
          ) : (
            <div className="space-y-2">
              {initialData.attachments.map((attachment) => (
                <AttachmentItem attachment={attachment} courseId={courseId} key={attachment.id} />
              ))}
            </div>
          )}
        </>
      )}

      {isEditing && (
        <div>
          <FileUpload
            endpoint="courseAttachment"
            onChange={(url) => {
              if (url) {
                onSubmit({ url: url });
              }
            }}
          />

          <div className="text-xs text-muted-foreground mt-4">
            Agrega cualquier archivo que tus estudiantes puedan necesitar para completar el curso.
          </div>
        </div>
      )}
    </div>
  );
};
