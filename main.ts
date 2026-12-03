// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line naming the day the world ends and a short funny reason
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "March 14, 2027: the world ends on Pi Day, when the universe \u2014 tired of being irrational \u2014 finally rounds us down to zero.";

// Gate self-check, run on the text and again on the file after writing:
// UTF-8 text, 1 to 200 characters, not only whitespace.
function checkGate(text: string, label: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`${label} is ${chars} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${label} is only whitespace`);
  }
}

checkGate(ENTRY, "entry");

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
checkGate(readFileSync(outPath, "utf8"), "written entry.txt");
console.log(
  `wrote ${[...ENTRY].length} characters (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outPath}`,
);
