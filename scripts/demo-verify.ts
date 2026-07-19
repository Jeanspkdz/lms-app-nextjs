import { readFile } from "node:fs/promises";
import path from "node:path";
import Mux from "@mux/mux-node";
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

const mux = new Mux({
  tokenId: requiredEnv("MUX_TOKEN_ID"),
  tokenSecret: requiredEnv("MUX_TOKEN_SECRET"),
});

const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function main() {
  const manifest = JSON.parse(
    await readFile(path.resolve(DEMO_MANIFEST_PATH), "utf8")
  ) as DemoAssetManifest;
  const teacherId = requiredEnv("DEMO_TEACHER_ID");
  const courseTitles = DEMO_COURSES.map((course) => course.title);
  const courses = await db.course.findMany({
    where: {
      userId: teacherId,
      title: { in: courseTitles },
    },
    include: {
      chapters: {
        orderBy: { position: "asc" },
        include: { muxData: true },
      },
      attachments: true,
    },
  });

  assert(courses.length === 7, `Expected 7 demo courses, found ${courses.length}`);
  assert(
    courses.every(
      (course) =>
        UUID_PATTERN.test(course.id) &&
        course.chapters.every(
          (chapter) =>
            UUID_PATTERN.test(chapter.id) &&
            chapter.muxData !== null &&
            UUID_PATTERN.test(chapter.muxData.id)
        ) &&
        course.attachments.every((attachment) =>
          UUID_PATTERN.test(attachment.id)
        )
    ),
    "Course, Chapter, MuxData, or Attachment contains a non-UUID ID"
  );
  assert(
    new Set(courses.map((course) => course.imageUrl)).size === 7,
    "Expected 7 distinct course covers"
  );
  assert(
    courses.every(
      (course) =>
        course.isPublished &&
        course.chapters.length === 3 &&
        course.chapters.every((chapter) => chapter.isPublished) &&
        course.chapters[0].isFree &&
        course.chapters.slice(1).every((chapter) => !chapter.isFree)
    ),
    "One or more demo courses have invalid publication or preview state"
  );
  assert(
    courses.reduce((count, course) => count + course.chapters.length, 0) === 21,
    "Expected 21 demo chapters"
  );
  assert(
    courses.reduce((count, course) => count + course.attachments.length, 0) ===
      1,
    "Expected exactly one demo attachment"
  );
  assert(
    courses.every(
      (course) =>
        new Set(
          course.chapters.map((chapter) => chapter.muxData?.assetId)
        ).size === 1
    ),
    "Each course must share one Mux asset across its three chapters"
  );
  assert(
    new Set(
      courses.flatMap((course) =>
        course.chapters.map((chapter) => chapter.muxData?.assetId)
      )
    ).size === 7,
    "Expected seven distinct Mux assets across the demo courses"
  );

  const muxAssets = await Promise.all(
    Object.values(manifest.mux).map(({ assetId }) =>
      mux.video.assets.retrieve(assetId)
    )
  );
  assert(muxAssets.length === 7, `Expected 7 Mux assets, found ${muxAssets.length}`);
  assert(
    muxAssets.every((asset) => asset.test !== true),
    "One or more Mux assets are test assets"
  );

  const statusSummary = muxAssets.reduce<Record<string, number>>(
    (summary, asset) => {
      summary[asset.status] = (summary[asset.status] ?? 0) + 1;
      return summary;
    },
    {}
  );

  console.log(
    JSON.stringify(
      {
        courses: courses.length,
        chapters: 21,
        distinctCovers: 7,
        attachments: 1,
        muxAssets: muxAssets.length,
        muxStatuses: statusSummary,
      },
      null,
      2
    )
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
