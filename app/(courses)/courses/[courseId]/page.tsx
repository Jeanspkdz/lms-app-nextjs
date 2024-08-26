import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function CoursePage({
  params,
}: {
  params: { courseId: string };
}) {
  const {courseId} = params


  const course = await db.course.findUnique({
    where: {
      id: courseId
    },
    include: {
      chapters: {
        where: {
          isPublished: true
        },
        orderBy: {
          position: "asc"
        }
      }
    }
  })

  if(!course) redirect("/") 

  return redirect(`/courses/${courseId}/chapters/${course.chapters[0].id}`)
}
