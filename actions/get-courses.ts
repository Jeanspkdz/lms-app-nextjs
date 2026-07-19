"use server";

import { db } from "@/lib/db";
import { getProgress } from "./get-progress-course";

//Action called in search page
interface getCourses {
  userId: string;
  title?: string;
  categoryId?: string;
}

export async function getCourses({ title, userId, categoryId }: getCourses) {
  try {
    //Get pusblished courses
    const courses = await db.course.findMany({
      where: {
        title: {
          contains: title,
          mode: "insensitive",
        },
        categoryId,
        isPublished: true,
      },
      include: {
        category: true,
        chapters: {
          where: {
            isPublished: true,
          },
          select: {
            id: true,
          },
        },
        purchases: {
          //to check if this cooyrse has been purchased by the user
          where: {
            userId,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const coursesWithProgress = await Promise.all(
      courses.map(async (course) => {
        if (course.purchases.length === 0) {
          return {
            ...course,
            progress: null,
          };
        }

        const courseProgress = await getProgress({
          courseId: course.id,
          userId,
        });

        return {
          ...course,
          progress: courseProgress,
        };
      })
    );

    return coursesWithProgress;
    
  } catch (error) {
    console.log("[GET_COURSES]");
    console.log(error);
  }
}
