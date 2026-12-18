// One excuse, delivered exactly as an employee might blurt it out:
// the alarms did their job, the dream did not.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I set three alarms, snoozed the meeting in my dream, and woke up convinced I'd nailed it.";

// The brief caps the line at twenty words; fail loudly rather than
// hand the judge an overlong excuse if this string is ever edited.
const wordCount = excuse.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`excuse runs to ${wordCount} words, over the 20-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);

process.exit(0);
