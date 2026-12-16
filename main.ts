// An alibi for the snooze button, delivered deadpan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alibiParts = [
  "I wasn't snoozing — I was giving my dreams a nine-minute",
  "performance review, and they passed with honors.",
];

function assembleAlibi(parts: string[]): string {
  const joined = parts.join(" ");
  if (joined.length > 120) throw new Error(`alibi is ${joined.length} chars, max 120`);
  return joined;
}

const dropZone = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dropZone, { recursive: true });
writeFileSync(join(dropZone, "entry.txt"), assembleAlibi(alibiParts) + "\n", "utf8");
// HR has been notified; the dreams keep their jobs.
