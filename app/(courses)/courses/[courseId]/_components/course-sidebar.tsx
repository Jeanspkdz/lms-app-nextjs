import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { Chapter, Course, UserProgress } from "@prisma/client";
import { redirect } from "next/navigation";
import { CourseSidebarItem } from "./course-sidebar-item";
import { CourseProgress } from "@/components/course-progress";

interface CourseSidebarProps {
  course: Course & {
    chapters: (Chapter & {
      userProgress: UserProgress[] | null; // it contains an array with only one item
    })[];
  };
  progressCount: number;
  creatorName: string;
}

export const CourseSidebar = async ({
  course,
  progressCount,
  creatorName,
}: CourseSidebarProps) => {
  const { userId } = await auth();
  if (!userId) redirect("/");

  //Ckeck if the user purchase the course
  const purchase = await db.purchase.findUnique({
    where: {
      userId_courseId: {
        userId,
        courseId: course.id,
      },
    },
  });

  return (
    <div className="h-full border-r flex flex-col overflow-y-auto shadow-xs">
      <div className="p-8 flex flex-col border-b">
        <h1 className="font-semibold">{course.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Creado por <span className="font-medium text-foreground">{creatorName}</span>
        </p>

        {/* //Todo Check purchase and add progrees acordingly */}
        {purchase && (
          <div className="mt-10">
              <CourseProgress
                variant="success"
                value={progressCount}
              />
          </div>
        )}
      </div>

      <div className="flex flex-col w-full">
        {course.chapters.map(chapter => (
          <CourseSidebarItem
            key={chapter.id}
            id={chapter.id}
            label={chapter.title}
            isCompleted={!!chapter.userProgress?.[0]?.isCompleted}
            isLocked={!chapter.isFree && !purchase }
            courseId={course.id}
          />
        ))}
      </div>
    </div>
  );
};
