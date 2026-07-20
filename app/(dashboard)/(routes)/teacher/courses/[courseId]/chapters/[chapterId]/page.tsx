import { IconBadge } from "@/components/icon-badge";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { ArrowLeft, Eye, LayoutDashboard, Video } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChapterTitleForm } from "./_components/chapter-title-form";
import { ChapterDescriptionForm } from "./_components/chapter-description-form";
import { ChapterAccessForm } from "./_components/chapter-access-form";
import { ChapterVideoForm } from "./_components/chapter-video-form";
import { Banner } from "@/components/banner";
import { ChapterActions } from "./_components/chapter-actions";

export default async function ChapterIdPage({
  params,
}: {
  params: Promise<{ chapterId: string; courseId: string }>;
}) {
  const { userId } = await auth();
  if (!userId) {
    return redirect("/");
  }

  const { courseId, chapterId } = await params;

  const chapter = await db.chapter.findUnique({
    where: {
      id: chapterId,
      courseId: courseId,
      course: {
        userId,
      },
    },
    include: {
      muxData: true,
    },
  });

  if (!chapter) {
    return redirect("/");
  }

  const requiredFields = [chapter.title, chapter.description, chapter.videoUrl];

  const totalFields = requiredFields.length;
  const completedFields = requiredFields.filter(Boolean).length;
  const completionText = `${completedFields}/${totalFields}`;

  const isComplete = requiredFields.every(Boolean);

  return (
    <>
      {!chapter.isPublished && (
        <Banner
          label="Este capítulo no está publicado. No será visible en el curso"
          variant={"warning"}
        />
      )}

      <div className="p-6">
        <div className="flex justify-between items-center">
          <div className="w-full ">
            <Link
              href={`/teacher/courses/${courseId}`}
              className="flex items-center text-sm hover:opacity-75 transition-opacity mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al curso
            </Link>

            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col gap-y-2">
                <h1 className="text-2xl font-medium">Creación del capítulo</h1>
                <span className="text-sm text-slate-700">
                  Completa todos los campos {completionText}
                </span>
              </div>

              <ChapterActions
                disabled={!isComplete}
                courseId={courseId}
                chapterId={chapterId}
                isPublished={chapter.isPublished}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-x-2">
                <IconBadge icon={LayoutDashboard} />
                <h2 className="text-xl">Personaliza tu capítulo</h2>
              </div>

              <ChapterTitleForm chapterId={chapterId} courseId={courseId} initialData={chapter} />

              <ChapterDescriptionForm
                chapterId={chapterId}
                courseId={courseId}
                initialData={chapter}
              />
            </div>

            <div>
              <div className="flex items-center gap-x-2">
                <IconBadge icon={Eye} />
                <h2 className="text-xl">Configuración de acceso</h2>
              </div>

              <ChapterAccessForm initialData={chapter} courseId={courseId} chapterId={chapterId} />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-x-2">
              <IconBadge icon={Video} />
              <h2 className="text-xl">Agrega un video</h2>
            </div>

            <ChapterVideoForm chapterId={chapterId} courseId={courseId} initialData={chapter} />
          </div>
        </div>
      </div>
    </>
  );
}
