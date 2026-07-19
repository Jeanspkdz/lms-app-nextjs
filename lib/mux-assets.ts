import Mux from "@mux/mux-node";

import { db } from "@/lib/db";

const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID,
  tokenSecret: process.env.MUX_TOKEN_SECRET,
});

const isMuxNotFoundError = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "status" in error &&
  error.status === 404;

export async function deleteMuxAssetIfUnreferenced(assetId: string) {
  const referenceCount = await db.muxData.count({
    where: { assetId },
  });

  if (referenceCount > 0) {
    return;
  }

  try {
    await mux.video.assets.delete(assetId);
  } catch (error) {
    if (!isMuxNotFoundError(error)) {
      throw error;
    }
  }
}
