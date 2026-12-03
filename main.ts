import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourcePath = new URL("./entry.txt", import.meta.url);
const excuse = readFileSync(sourcePath, "utf-8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), excuse, "utf-8");

const writtenBack = readFileSync(join(outDir, "entry.txt"), "utf-8");
if (writtenBack !== excuse) {
  throw new Error("output entry.txt differs from source entry.txt");
}

const byteCount = Buffer.byteLength(excuse, "utf-8");
console.log(`wrote ${excuse.length} characters (${byteCount} bytes) to ${join(outDir, "entry.txt")}`);
