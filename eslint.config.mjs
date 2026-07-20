import { defineConfig, globalIgnores } from "eslint/config";
import clerkNext from "@clerk/eslint-plugin/next";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    plugins: {
      "@clerk/next": clerkNext,
    },
    rules: {
      "@clerk/next/require-auth-protection": [
        "error",
        {
          protected: ["app/**"],
          public: ["app/(auth)/**", "app/api/uploadthing/**", "app/api/webhook/**"],
        },
      ],
    },
  },
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts"]),
]);
