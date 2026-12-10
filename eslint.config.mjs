import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Équivalent flat config de l'ancien .eslintrc.json
// ("next/core-web-vitals" + "next/typescript"), requis par Next.js 16 / ESLint 9.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
