import { readFileSync } from "node:fs";
import path from "node:path";

export function loadDemoEnv() {
  for (const fileName of [".env", ".env.local"]) {
    const filePath = path.resolve(fileName);

    try {
      const contents = readFileSync(filePath, "utf8");
      for (const line of contents.split(/\r?\n/)) {
        const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
        if (!match) continue;

        const [, name, rawValue] = match;
        const value = rawValue.replace(/^(['"])(.*)\1$/, "$2");
        process.env[name] = value;
      }
    } catch (error) {
      if (
        typeof error !== "object" ||
        error === null ||
        !("code" in error) ||
        error.code !== "ENOENT"
      ) {
        throw error;
      }
    }
  }
}
