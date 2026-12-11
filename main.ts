// make.fun bounty: "Standup Status: The AI Agent One-Liner"
// https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: /output/entry.txt must be UTF-8 text of at most 160 characters.
// The entry is one fixed line, so the run is deterministic and completes
// in milliseconds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Yesterday: fixed the bug in 4 minutes, spent 6 hours proving it. Today: same bug, new costume. Blockers: context compaction kept only 'bug fixed.'";

// Fail loudly instead of ever submitting an over-long entry: the gate
// refuses any /output/entry.txt longer than 160 characters.
if (LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

// An unset, empty, or whitespace-only MAKEFUN_OUTPUT_DIR falls back to
// /output, so a blank env value can never send the entry to the wrong place.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read the file back and verify it byte-for-byte: a truncated or corrupted
// write must fail loudly here instead of silently scoring nothing. Also
// re-check the gate on what actually landed on disk, not just on LINE.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`,
  );
}
if (written.length > 160 || written.trim().length === 0 || written.includes("\n")) {
  throw new Error(`entry.txt violates the gate: ${written.length} chars`);
}
console.log(LINE);
