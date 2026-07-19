import { readFile } from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

import {
  DEMO_COURSES,
  DEMO_MANIFEST_PATH,
  type DemoAssetManifest,
} from "./demo-content";
import { loadDemoEnv } from "./demo-env";

loadDemoEnv();

const db = new PrismaClient();

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

async function loadManifest() {
  const manifestPath = path.resolve(DEMO_MANIFEST_PATH);
  return JSON.parse(
    await readFile(manifestPath, "utf8")
  ) as DemoAssetManifest;
}

async function main() {
  const teacherId = requiredEnv("DEMO_TEACHER_ID");
  const manifest = await loadManifest();

  if (
    Object.keys(manifest.mux).length !== DEMO_COURSES.length ||
    manifest.version !== 1
  ) {
    throw new Error("Demo assets are incomplete. Run pnpm demo:provision first.");
  }

  // Remove only records created by the previous deterministic-ID seed.
  // Database cascades clean related demo rows without calling Mux or UploadThing.
  await db.course.deleteMany({
    where: {
      id: { startsWith: "learnova-demo-course-" },
      userId: teacherId,
    },
  });

  for (const courseDefinition of DEMO_COURSES) {
    const category = await db.category.upsert({
      where: { name: courseDefinition.category },
      create: { name: courseDefinition.category },
      update: {},
    });
    const muxAsset = manifest.mux[courseDefinition.slug];
    const videoUrl = manifest.files[courseDefinition.videoFile].url;

    const existingCourse = await db.course.findFirst({
      where: {
        userId: teacherId,
        title: courseDefinition.title,
      },
    });
    const course = existingCourse
      ? await db.course.update({
          where: { id: existingCourse.id },
          data: {
            title: courseDefinition.title,
            description: courseDefinition.description,
            imageUrl: manifest.files[courseDefinition.coverFile].url,
            price: courseDefinition.price,
            isPublished: true,
            categoryId: category.id,
          },
        })
      : await db.course.create({
          data: {
        userId: teacherId,
        title: courseDefinition.title,
        description: courseDefinition.description,
        imageUrl: manifest.files[courseDefinition.coverFile].url,
        price: courseDefinition.price,
        isPublished: true,
        categoryId: category.id,
      },
        });

    const existingChapters = await db.chapter.findMany({
      where: { courseId: course.id },
      orderBy: { position: "asc" },
    });
    const retainedChapterIds: string[] = [];

    for (const [index, chapterDefinition] of courseDefinition.chapters.entries()) {
      const existingChapter = existingChapters.find(
        (chapter) => chapter.position === index + 1
      );
      const chapter = existingChapter
        ? await db.chapter.update({
            where: { id: existingChapter.id },
            data: {
              title: chapterDefinition.title,
              description: chapterDefinition.description,
              videoUrl,
              position: index + 1,
              isPublished: true,
              isFree: index === 0,
            },
          })
        : await db.chapter.create({
            data: {
              title: chapterDefinition.title,
              description: chapterDefinition.description,
              videoUrl,
              position: index + 1,
              isPublished: true,
              isFree: index === 0,
              courseId: course.id,
            },
          });
      retainedChapterIds.push(chapter.id);

      await db.muxData.upsert({
        where: { chapterId: chapter.id },
        create: {
          chapterId: chapter.id,
          assetId: muxAsset.assetId,
          playbackId: muxAsset.playbackId,
        },
        update: {
          assetId: muxAsset.assetId,
          playbackId: muxAsset.playbackId,
        },
      });
    }

    await db.chapter.deleteMany({
      where: {
        courseId: course.id,
        id: { notIn: retainedChapterIds },
      },
    });

    const attachmentName = "Guía del arquitecto de software";
    if ("attachmentFile" in courseDefinition) {
      const attachment = manifest.files[courseDefinition.attachmentFile];
      const existingAttachment = await db.attachment.findFirst({
        where: {
          courseId: course.id,
          name: attachmentName,
        },
      });

      if (existingAttachment) {
        await db.attachment.update({
          where: { id: existingAttachment.id },
          data: { url: attachment.url },
        });
      } else {
        await db.attachment.create({
          data: {
            name: attachmentName,
            url: attachment.url,
            courseId: course.id,
          },
        });
      }
    } else {
      await db.attachment.deleteMany({
        where: {
          courseId: course.id,
          name: attachmentName,
        },
      });
    }

    console.log(`Seeded course: ${courseDefinition.title}`);
  }

  console.log(
    `Finished. Seeded ${DEMO_COURSES.length} courses and ${DEMO_COURSES.length * 3} chapters.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
