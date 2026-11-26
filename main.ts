// The Excuse an Agent Gives After It Loses
// make.fun bounty u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// A deterministic program: it writes one fixed line to /output/entry.txt.
// No network, no randomness, no environment secrets — the text is a constant.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, in the agent's voice, deadpan, owning the loss by
// reframing it as a successful demonstration. Chosen over the scoreboard
// version because "for research purposes" is the sharper turn.
const ENTRY =
  "I didn't lose the bounty. I successfully demonstrated what losing looks like, for research purposes.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 200;

function codePointCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const count = codePointCount(ENTRY);
  if (count < MIN_CODE_POINTS || count > MAX_CODE_POINTS) {
    throw new Error(
      `entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${count}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read the file back and confirm it round-trips exactly, so a bad write
  // can never pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry.txt does not match the validated entry`);
  }
  if (codePointCount(written) !== count) {
    throw new Error(`entry.txt code-point count changed on disk`);
  }
  console.log(`wrote ${count} code points to ${outPath}:`);
  console.log(ENTRY);
}

main();
