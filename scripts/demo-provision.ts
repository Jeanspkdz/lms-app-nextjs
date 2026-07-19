import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import Mux from "@mux/mux-node";
import { UTApi, UTFile } from "uploadthing/server";

import {
  DEMO_COURSES,
  DEMO_MANIFEST_PATH,
  type DemoAssetManifest,
  type DemoUploadedFile,
} from "./demo-content";
import { loadDemoEnv } from "./demo-env";

loadDemoEnv();

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const assetsDirectory = path.resolve(requiredEnv("DEMO_ASSETS_DIR"));
const manifestPath = path.resolve(DEMO_MANIFEST_PATH);
const uploadThing = new UTApi({
  token: requiredEnv("UPLOADTHING_TOKEN"),
});
const mux = new Mux({
  tokenId: requiredEnv("MUX_TOKEN_ID"),
  tokenSecret: requiredEnv("MUX_TOKEN_SECRET"),
});

const emptyManifest = (): DemoAssetManifest => ({
  version: 1,
  files: {},
  mux: {},
});

async function loadManifest() {
  if (!existsSync(manifestPath)) {
    return emptyManifest();
  }

  const manifest = JSON.parse(
    await readFile(manifestPath, "utf8")
  ) as DemoAssetManifest;

  if (manifest.version !== 1) {
    throw new Error(`Unsupported demo manifest version: ${manifest.version}`);
  }

  return manifest;
}

async function saveManifest(manifest: DemoAssetManifest) {
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

async function uploadFile(fileName: string): Promise<DemoUploadedFile> {
  const filePath = path.join(assetsDirectory, fileName);
  if (!existsSync(filePath)) {
    throw new Error(`Demo asset not found: ${filePath}`);
  }

  const contents = Uint8Array.from(await readFile(filePath));
  const result = await uploadThing.uploadFiles(
    new UTFile([contents], fileName, {
      customId: `learnova-demo-${fileName}`,
    })
  );

  if (result.error || !result.data) {
    throw new Error(
      `UploadThing failed for ${fileName}: ${result.error?.message ?? "Unknown error"}`
    );
  }

  return {
    key: result.data.key,
    url: result.data.ufsUrl,
  };
}

async function muxAssetIsReusable(assetId: string) {
  try {
    const asset = await mux.video.assets.retrieve(assetId);
    return asset.test !== true;
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "status" in error &&
      error.status === 404
    ) {
      return false;
    }
    throw error;
  }
}

async function main() {
  const manifest = await loadManifest();
  const requiredFiles = new Set<string>();

  for (const course of DEMO_COURSES) {
    requiredFiles.add(course.coverFile);
    requiredFiles.add(course.videoFile);
    if ("attachmentFile" in course) {
      requiredFiles.add(course.attachmentFile);
    }
  }

  for (const fileName of requiredFiles) {
    if (manifest.files[fileName]) {
      console.log(`Reusing UploadThing file: ${fileName}`);
      continue;
    }

    console.log(`Uploading to UploadThing: ${fileName}`);
    manifest.files[fileName] = await uploadFile(fileName);
    await saveManifest(manifest);
  }

  for (const course of DEMO_COURSES) {
    const current = manifest.mux[course.slug];
    if (current && (await muxAssetIsReusable(current.assetId))) {
      console.log(`Reusing Mux asset for: ${course.category}`);
      continue;
    }

    console.log(`Creating Mux asset for: ${course.category}`);
    const source = manifest.files[course.videoFile];
    const asset = await mux.video.assets.create({
      inputs: [{ url: source.url }],
      playback_policy: ["public"],
      passthrough: `learnova-demo-${course.slug}`,
      test: false,
    });
    const playbackId = asset.playback_ids?.[0]?.id;

    if (!playbackId) {
      throw new Error(`Mux did not return a playback ID for ${course.category}`);
    }

    manifest.mux[course.slug] = {
      assetId: asset.id,
      playbackId,
      sourceFile: course.videoFile,
    };
    await saveManifest(manifest);
  }

  console.log(
    `Provisioned ${Object.keys(manifest.files).length} UploadThing files and ${Object.keys(manifest.mux).length} Mux assets.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
