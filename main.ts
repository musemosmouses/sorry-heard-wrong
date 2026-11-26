import { mkdirSync, writeFileSync } from "node:fs";

// A smart speaker that dropped the "don't" from its owner's whisper and
// answered with the national anthem at full volume. One line, 121 chars.
const apology =
  "Sorry. You said 'don't wake the baby.' I heard 'wake the baby.' I played the national anthem at full volume. He's up now.";

// The gate allows at most 140 characters; refuse to write anything longer
// rather than ship an entry the scorer would mark invalid.
if (apology.length > 140) {
  throw new Error(`apology is ${apology.length} characters, over the 140 cap`);
}

// Write the apology and nothing else: one line, no trailing newline, so the
// file the judge reads is exactly the text above, byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, apology, "utf8");
