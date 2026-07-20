import Mux from "@mux/mux-node";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { Chapter } from "@prisma/client";
import { deleteMuxAssetIfUnreferenced } from "@/lib/mux-assets";

const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

const isMuxNotFoundError = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error && error.status === 404;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ courseId: string; chapterId: string }> },
) {
  await auth.protect();
  try {
    const { chapterId, courseId } = await params;
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const chapter = await db.chapter.findFirst({
      where: {
        id: chapterId,
        courseId,
        course: { userId },
      },
      include: {
        muxData: true,
      },
    });

    if (!chapter) {
      return new NextResponse("Not Found", { status: 404 });
    }

    if (!chapter.muxData) {
      return NextResponse.json({ status: "missing" });
    }

    try {
      const asset = await mux.video.assets.retrieve(chapter.muxData.assetId);
      return NextResponse.json({ status: asset.status });
    } catch (error) {
      if (isMuxNotFoundError(error)) {
        return NextResponse.json({ status: "missing" });
      }
      throw error;
    }
  } catch (error) {
    console.log("[CHAPTER_MUX_STATUS]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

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

    const { isPublished, ...values }: Chapter = await req.json();

    //Updated chapter
    const chapter = await db.chapter.update({
      where: {
        id: chapterId,
        courseId,
      },
      data: {
        ...values,
      },
    });

    // If the user update their video
    if (values.videoUrl) {
      const existingMuxData = await db.muxData.findFirst({
        where: {
          chapterId,
        },
      });

      if (existingMuxData) {
        await db.muxData.delete({ where: { id: existingMuxData.id } });
        await deleteMuxAssetIfUnreferenced(existingMuxData.assetId);
      }

      const asset = await mux.video.assets.create({
        inputs: [{ url: values.videoUrl! }],
        playback_policy: ["public"],
        test: false,
      });

      await db.muxData.create({
        data: {
          chapterId,
          assetId: asset.id, // To handle get and delete actions
          playbackId: asset.playback_ids?.[0].id, // To stream and give permissions
        },
      });
    }

    return NextResponse.json(chapter);
  } catch (error) {
    console.log("[COURSES_CHAPTER_ID]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function DELETE(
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

    //Check if the chapter id exists
    const chapter = await db.chapter.findUnique({
      where: {
        id: chapterId,
      },
      include: {
        muxData: true,
      },
    });

    if (!chapter) {
      return new Response("Chapter Not Found", { status: 500 });
    }

    //Delete chapter
    const chapterDeleted = await db.chapter.delete({
      where: {
        id: chapter.id,
      },
    });

    if (chapter.muxData) {
      await deleteMuxAssetIfUnreferenced(chapter.muxData.assetId);
    }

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

    return NextResponse.json(chapterDeleted);
  } catch (error) {
    console.log("[CHAPTER_ID_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
