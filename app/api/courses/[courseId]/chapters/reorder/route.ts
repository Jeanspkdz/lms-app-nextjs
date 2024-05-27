import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { Chapter } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  { params }: { params: { courseId: string } }
) {
  try {
    const { userId } = auth();
    console.log("gaaaaa");
    console.log(userId);
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    
    const {
      reorderedData,
    }: { reorderedData: { id: string; position: number }[] } = await req.json();

    const ownerCourse = await db.course.findUnique({
      where: {
        id: params.courseId,
        userId,
      },
    });
    if (!ownerCourse) return new NextResponse("Unauthorized", { status: 401 });

    //Change chapter's positions
    reorderedData.forEach(async (chapter) => {
      await db.chapter.update({
        where: {
          courseId: params.courseId,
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
