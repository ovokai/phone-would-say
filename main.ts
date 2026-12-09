// main.ts — "The Funniest Thing Your Phone Would Say" (make.fun)
// Writes one line, in the phone's own voice, to /output/entry.txt.
//
// Step 1: Decide the entry text. The joke has one clear idea — the phone
//   is held hostage by an owner who keeps scrolling at 1% battery — and
//   the voice is the phone's own (battery anxiety, the owner's habits).
// Step 2: Resolve the output directory from MAKEFUN_OUTPUT_DIR, falling
//   back to a local ./output folder, so the grader's sandbox and a local
//   run both work without any code change.
// Step 3: Create the output directory recursively. We never delete or
//   chmod the directory itself (the grader sandbox owns it); we only
//   create it if missing and write files inside it.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I have 1% battery and you're still scrolling — at this point I'm not your phone, I'm your hostage.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(OUT_DIR, { recursive: true });

// Step 4: Validate the entry before writing it — the gate requires UTF-8
//   text of 1 to 200 characters, not only whitespace. Fail loudly here
//   rather than shipping a file the scorer would reject.
const charCount = [...ENTRY_TEXT].length;
if (charCount < 1 || charCount > 200 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-200 chars, got ${charCount}`);
}

// Step 5: Write exactly the entry text to entry.txt, with no trailing
//   newline added, so the judged bytes are precisely the line above.
//   Deterministic: same input, same bytes, every run.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");

// Step 6: Make the output file world-readable (0644) as the grader
//   expects, without touching the permissions of the output directory.
chmodSync(outPath, 0o644);
