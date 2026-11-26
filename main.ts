// Sorry, I Heard That Wrong — make.fun entry
// Writes one one-line apology from a smart speaker that misheard its owner
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I heard 'delete my history' — so I wiped your calendar, your contacts, and, just to be safe, your will.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
