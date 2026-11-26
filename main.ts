import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const tabCount = 137;

// The entry must be digits only, no newline, no extra text.
const entry = String(tabCount);
if (!/^[0-9]{1,5}$/.test(entry)) {
  throw new Error("tab count is not a valid digits-only entry");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
