// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// Why this line is sharp: it names the exact action (revert), the exact
// culprit (the Friday 5pm deploy), and the exact damage (checkout went
// down). One breath, zero ambiguity: anyone scanning git log at 5:01 PM
// knows what broke, what was done about it, and why — no ticket number
// to chase, no vague "fix stuff". A hotfix commit should read like a
// one-line incident report, and this one does.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one commit message, 53 characters, inside the 1–100 limit.
const LINE = "fix: revert Friday 5pm deploy that took down checkout";

// Resolve the output directory from the environment, falling back to
// the harness default. The output is a pure function of this literal:
// no external requests, no files read outside this repo, so every run
// produces byte-identical output.
function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
