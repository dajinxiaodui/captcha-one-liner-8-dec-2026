// Funniest CAPTCHA One-Liner — make.fun entry
// The program writes one line, at most 200 characters, that a CAPTCHA
// challenge says to the human trying to prove they are not a robot.
// The joke is told in the machine's own voice: polite, suspicious,
// faintly smug — and it already knows the answer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Click every traffic light. I already know you are human — I just enjoy watching you do my homework for free.";

if (LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} characters, over the 200 cap`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
