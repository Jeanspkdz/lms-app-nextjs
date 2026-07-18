import { db } from "@/lib/db";
import { Attachment, Course } from "@prisma/client";
import { redirect } from "next/navigation";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  const course = await db.course.findUnique({
    where: {
      id: courseId,
    },
    include: {
      chapters: true,
    },
  });

  if (!course) redirect("/");

  return redirect(`/courses/${courseId}/chapters/${course.chapters[0].id}`);
}
