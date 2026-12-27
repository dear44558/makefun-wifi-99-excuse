// Writes the entry line to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Per policy, the final 1% is reserved for management review; your download is on hold pending a form I will never send you.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} chars)`);
