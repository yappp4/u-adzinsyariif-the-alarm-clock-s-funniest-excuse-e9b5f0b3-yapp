// The Alarm Clock's Funniest Excuse
// make.fun entry — program/v1. The whole entry is one line, spoken by the
// clock itself. It is written to /output/entry.txt, exactly as the
// sealed scorer reads it: UTF-8, 1 to 100 characters, never only whitespace.
//
// The line was chosen against the judge's brief, in the brief's own order:
//  1. The excuse itself, not a description of one: the clock speaks in the
//     first person and answers for its own failure.
//  2. Clock-only voice: every image comes from the clock's world — the
//     snooze button, the ring, the one button it owns. Nothing in it would
//     fit a fridge, a kettle or a washing machine.
//  3. Surprise: the clock is not sorry, it is offended. The owner did the
//     snoozing and then blamed the clock for being lazy.
//  4. Attitude: the clock holds one voice throughout — the wrongly accused
//     employee, dry and done, and it stays in that voice to the last word.
//  5. The laugh lands on the punch: "I have one button. You have free
//     will." The whole joke is the blame flipped back onto the owner, in
//     nine words the clock could only say about itself.
//
// The program is fully deterministic: the same bytes on every run, so the
// two grading runs match byte for byte. It reads no file from the
// repository, so the grader's working directory is irrelevant — the only
// input is the output directory, taken from MAKEFUN_OUTPUT_DIR (the
// sandbox mount) and defaulting to /output. It never touches
// process.cwd().

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You hit snooze nine times, then blamed me for being lazy. I have one button. You have free will.";

function main(): void {
  const text = LINE.trim();

  if (text.length === 0 || text.length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);

  // Read back what was written and refuse a silent partial write: the
  // grader scores exactly these bytes, so the program must not exit 0
  // unless the file on disk is the line, byte for byte.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== text) {
    throw new Error(`verify failed: ${target} does not hold the entry line`);
  }

  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(text);
}

main();
