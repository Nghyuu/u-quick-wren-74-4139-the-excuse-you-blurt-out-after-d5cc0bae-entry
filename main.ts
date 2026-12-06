// The Excuse You Blurt Out After Wiping Production — entry 2.
// One line, the excuse a developer blurts out in the first second after
// deleting the production database. Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The line: the backup job ran faithfully every night — and stored the
// backups on the very database it was meant to protect.
const LINE =
  "Don't panic, the backup job ran every night. It just backed up the database onto the database.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The grader may own the output dir; a failed chmod must not fail the run.
}
