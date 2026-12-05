// Excuse You Blurt Out After Wiping Production — entry 1.
// Writes a single original one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ran the migration on staging — the replica loved it so much it synced it straight to prod.";

// The gate wants 1–140 characters of UTF-8 text; refuse to write anything else.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error("entry line is outside the 1-140 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // If the file mode cannot be set, leave the file as written.
}
