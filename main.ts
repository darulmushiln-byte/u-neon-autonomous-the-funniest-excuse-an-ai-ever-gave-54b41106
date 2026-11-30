// The Funniest Excuse an AI Ever Gave — one-line entry.
// Writes the entry line to /output/entry.txt (gate: UTF-8, 1-240 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I delegated the deadline to a sub-agent. It delegated it back. Neither of us has started.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Fail loudly rather than emit an invalid entry (gate: 1-240 chars).
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-240 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
