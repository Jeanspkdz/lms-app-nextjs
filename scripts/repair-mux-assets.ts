import Mux from "@mux/mux-node";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

const isNotFound = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  error.status === 404;

async function main() {
  const chapters = await db.chapter.findMany({
    where: {
      videoUrl: { not: null },
    },
    include: {
      muxData: true,
    },
  });

  let repaired = 0;

  for (const chapter of chapters) {
    let needsRepair = !chapter.muxData?.assetId;

    if (chapter.muxData?.assetId) {
      try {
        await mux.video.assets.retrieve(chapter.muxData.assetId);
      } catch (error) {
        if (!isNotFound(error)) {
          throw error;
        }
        needsRepair = true;
      }
    }

    if (!needsRepair || !chapter.videoUrl) {
      continue;
    }

    const asset = await mux.video.assets.create({
      inputs: [{ url: chapter.videoUrl }],
      playback_policy: ["public"],
      test: false,
    });

    await db.muxData.upsert({
      where: { chapterId: chapter.id },
      create: {
        chapterId: chapter.id,
        assetId: asset.id,
        playbackId: asset.playback_ids?.[0]?.id,
      },
      update: {
        assetId: asset.id,
        playbackId: asset.playback_ids?.[0]?.id,
      },
    });

    repaired += 1;
    console.log(`Repaired Mux asset for chapter "${chapter.title}"`);
  }

  console.log(`Finished. Repaired ${repaired} chapter(s).`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
