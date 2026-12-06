// The Excuse You Blurt Out After Wiping Production
// make.fun competition: u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// The program writes exactly one line to /output/entry.txt: the excuse a
// developer blurts out in the first second after deleting the production
// database. The sealed gate allows 1 to 140 UTF-8 characters, not only
// whitespace, so the line is checked here before it is written.
//
// The line: one scene (the second prod is dropped), one odd time
// (3:33 a.m.), one named person (Gary), and the punchline saved for the
// final clause — the backup is not in a vault, it is on a laptop in a taxi.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Relax \u2014 I dropped prod at 3:33 a.m., but the backup lives on Gary's laptop, and Gary's laptop lives in a taxi somewhere near Ohio.";

const MAX_CHARS = 140;

function main(): void {
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `excuse must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("excuse must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
  console.log(line);
}

main();
