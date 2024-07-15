"use server";

import { db } from "@/lib/db";

interface getProgressProps {
  userId: string;
  courseId: string;
}

export async function getProgress({
  courseId,
  userId,
}: Record<"userId" | "courseId", string>) {
  try {
    // Get ;published chapter by course
    const publishedChapters = await db.chapter.findMany({
      where: {
        id: courseId,
        isPublished: true,
      },
    });

    const publishedChaptersId = publishedChapters.map((chapter) => chapter.id);

    //Get completed chapters
    const completedChapters = await db.userProgress.count({
      where: {
        userId: userId,
        isCompleted: true,
        chapterId: {
          in: publishedChaptersId,
        },
      },
    });

    //Find chapters by course
    const progressPercentage =
      (completedChapters / publishedChapters.length) * 100;

    return progressPercentage;
  } catch (error) {
    console.log("[GET_PROCESS_COURSE_ACTION]");
    console.log(error);
    return 0
  }
}
