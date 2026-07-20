import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  await auth.protect();
  try {
    const { courseId } = await params;

    const { userId } = await auth();
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    const ownCourse = await db.course.findUnique({
      where: {
        id: courseId,
        userId,
      },
      include: {
        chapters: true,
      },
    });
    if (!ownCourse) return new NextResponse("Unauthorized", { status: 401 });

    //Get total course's published chapters
    const hasPublishedChapters = ownCourse.chapters.some((chapter) => chapter.isPublished);

    if (
      !ownCourse.categoryId ||
      !ownCourse.title ||
      !ownCourse.description ||
      !ownCourse.imageUrl ||
      !hasPublishedChapters
    ) {
      return new NextResponse("Missing required fields", { status: 401 });
    }

    //Update course
    const updatedCourse = await db.course.update({
      where: {
        id: courseId,
      },
      data: {
        isPublished: true,
      },
    });

    return NextResponse.json(updatedCourse);
  } catch (error) {
    console.log("[COURSE_ID_PUBLISH]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
