// One-line commit message for a very small refactor.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

const line =
  "refactor(core): small cleanup, no behavior change (214 files, +9,412/-9,388; the other 213 were load-bearing)";

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

// Read back and confirm the file round-trips byte-identically.
const written = readFileSync(OUTPUT_PATH);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("entry.txt did not round-trip byte-identically");
}
