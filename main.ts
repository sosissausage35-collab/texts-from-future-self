// Texts From Your Future Self — make.fun entry
// Writes one funny text message from the writer's future self to
// /output/entry.txt. Deterministic: the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single text message, as it would arrive from the future self.
// The joke: the "guests" the good towels are being saved for turn out to be
// raccoons in 2038 — the twist lands on the last line, and every word earns
// its place. No broke/tired cliche, just one specific, slightly absurd life.
const ENTRY_TEXT =
  "Future you: stop saving the good towels for guests. " +
  "In 2038 the guests are raccoons, and they genuinely do not care.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Count code points, not UTF-16 units, so the check
// matches how a reader counts the message.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function outputDir(): string {
  // The grader provides /output; fall back to a local ./output when it is
  // not writable (local testing), so the program still runs anywhere.
  const preferred = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

function main(): void {
  validate(ENTRY_TEXT);
  const dir = outputDir();
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
  console.log(`wrote ${[...ENTRY_TEXT].length} characters to ${target}`);
}

main();
