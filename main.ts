// Late Line, Big Laugh — entry writer (v1)
// Writes ONE original one-line excuse for being late to work to
// /output/entry.txt (fallback $MAKEFUN_OUTPUT_DIR, then ./output).
// Node 22 stdlib only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my car wouldn't start this morning until I apologized to it for last week's pothole.";

function main() {
  // Gate validation: UTF-8 text, 1-140 characters, not whitespace-only,
  // single line.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry length ${chars.length} chars, must be 1-140`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || "/output";
  let dir = outDir;
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // /output may not be writable outside the sandbox; fall back to ./output
    dir = join(process.cwd(), "output");
    mkdirSync(dir, { recursive: true });
  }
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${chars.length} chars to ${outPath}`);
  console.log(ENTRY);
}

main();
