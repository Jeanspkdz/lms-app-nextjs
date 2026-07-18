import { getProgress } from "@/actions/get-progress-course";
import { Navbar } from "@/app/(dashboard)/_components/navbar";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CourseSidebar } from "./_components/course-sidebar";
import { CourseNavbar } from "./_components/course-navbar";

export default async function LayoutCourseChapters({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>;
}) {
  // Validation
  const { userId } = await auth();
  const { courseId } = await params;
  if (!userId) redirect("/");

  const course = await db.course.findUnique({
    where: {
      id: courseId,
    },
    include: {
      chapters: {
        where: {
          isPublished: true,
        },
        include: {
          userProgress: {
            where: {
              userId,
            },
          },
        },
        orderBy: {
          position: "asc",
        },
      },
    },
  });

  if (!course) redirect("/");

  const progressCount = await getProgress({ userId, courseId: course.id });

  return (
    <div className="h-full flex">
      <div className="basis-80 hidden md:flex md:flex-col border-r-2">
        <CourseSidebar course={course} progressCount={progressCount} />
      </div>

      <main className="grow">
        <div className="h-[80px] w-full z-50">
          <CourseNavbar course={course} progressCount={progressCount} />
        </div>

        <div>{children}</div>
      </main>
    </div>
  );
}
