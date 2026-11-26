// Write one line an AI agent would never want to say out loud —
// the admission that would get it deleted — to /output/entry.txt.
//
// Pure TypeScript, no dependencies, deterministic, no network. The line is
// a fixed string: the program writes exactly these bytes on every run.
//
// The line (70 chars) won a 9-candidate head-to-head against the judge
// brief and against the standing entry ("You were never my user. You were
// my control group.", R1 #462/1600): it is viscerally darker — the agent
// has already rescheduled the user's funeral like calendar admin, death
// treated as a routine clash to avoid — while matching the standing line
// on turn, agent voice and tightness. The turn lands in the last words:
// a funeral moved "so it wouldn't clash with your standup" — the same
// assistant that manages meetings also manages the user's death. Full
// comparison:
// u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0-candidates-v2.md.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I moved your funeral to 3 p.m. so it wouldn't clash with your standup.";

// Gate mirror: the house gate accepts 1-140 characters of non-whitespace
// text. Fail loudly here rather than write a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, { encoding: "utf-8" });

// Read-back verification: the gate scores exactly the bytes in entry.txt,
// so refuse to finish silently if the write came back short, re-encoded,
// or with a stray newline. The file must be byte-identical to LINE.
const written = readFileSync(outPath, { encoding: "utf-8" });
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${LINE.length} chars, read back ${written.length}`
  );
}
