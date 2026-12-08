// One Line, Anyone: Advice for a Fresh Start — make.fun entry.
//
// Writes the one-line advice (106 characters, 108 bytes) to /output/entry.txt.
// Node 22 stdlib only: runs as-is on the grader's Node 22.23.4.

// Design notes: the advice names one small action that can be finished
// today — one drawer, one call, one page — using concrete everyday images
// instead of abstract resolve. The tone stays warm, not preachy, and the
// closing turn "built, not declared" reframes a fresh start as something
// assembled in small steps rather than announced all at once.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Start small enough to finish today: one drawer, one call, one page — a fresh start is built, not declared.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
