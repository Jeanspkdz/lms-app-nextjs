import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string; chapterId: string }> },
) {
  await auth.protect();
  try {
    const { chapterId, courseId } = await params;

    const { userId } = await auth();
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    const ownCourse = await db.course.findUnique({
      where: {
        id: courseId,
        userId,
      },
    });
    if (!ownCourse) return new NextResponse("Unauthorized", { status: 401 });

    //Find current chapter
    const currentChapter = await db.chapter.findUnique({
      where: {
        id: chapterId,
        courseId,
      },
    });

    //Update state
    const updatedChapter = await db.chapter.update({
      where: {
        id: chapterId,
        courseId,
      },
      data: {
        isPublished: !currentChapter?.isPublished,
      },
    });

    //Check if the course have more than 1 chapter published to change isPublished to false
    const numPublishedChapters = await db.chapter.count({
      where: {
        course: {
          id: courseId,
        },
        isPublished: true,
      },
    });

    if (numPublishedChapters === 0) {
      await db.course.update({
        where: {
          id: courseId,
        },
        data: {
          isPublished: false,
        },
      });
    }

    return NextResponse.json(updatedChapter);
  } catch (error) {
    console.log("[CHAPTER_ID_STATE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
