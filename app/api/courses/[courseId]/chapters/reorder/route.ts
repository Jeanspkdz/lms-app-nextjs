import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { Chapter } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  await auth.protect();
  try {
    const { userId } = await auth();
    const { courseId } = await params;
    console.log("gaaaaa");
    console.log(userId);
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    const { reorderedData }: { reorderedData: { id: string; position: number }[] } =
      await req.json();

    const ownerCourse = await db.course.findUnique({
      where: {
        id: courseId,
        userId,
      },
    });
    if (!ownerCourse) return new NextResponse("Unauthorized", { status: 401 });

    //Change chapter's positions
    reorderedData.forEach(async (chapter) => {
      await db.chapter.update({
        where: {
          courseId,
          id: chapter.id,
        },
        data: {
          position: chapter.position,
        },
      });
    });

    return new NextResponse("Success", { status: 200 });
  } catch (error) {
    console.log("[REORDER]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
