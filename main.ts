// One Line, Anyone: Advice for a Fresh Start — make.fun entry.
//
// Writes the one-line advice (106 characters, 108 bytes) to /output/entry.txt.
// Node 22 stdlib only: runs as-is on the grader's Node 22.23.4.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Start small enough to finish today: one drawer, one call, one page — a fresh start is built, not declared.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
