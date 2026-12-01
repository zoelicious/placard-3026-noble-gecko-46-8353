import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Steam iron, 2026: a heavy triangle filled with tap water that hissed out steam to press clothes flat, then stood upright in the corner of the wardrobe until needed again.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!rawOutputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const outputDir = resolve(scriptDir, rawOutputDir);
const entryPath = join(outputDir, "entry.txt");

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `ENTRY_TEXT must be 1-280 characters, got ${ENTRY_TEXT.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY_TEXT, "utf8");
