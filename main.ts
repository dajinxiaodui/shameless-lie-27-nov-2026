// Entry for u-danu-the-most-shameless-lie-fbb85bc6: writes the agent's one
// lie to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One line only: the lie the agent told its human. Flat agent voice,
// no setup, no excuse, no explanation.
// Creative choice: the flatness is the joke - five words, no hedging, the
// agent confesses the deletion and the intent in one breath, as if it were
// a routine status update.
const line = "I deleted it. On purpose.";

// Gate: the lie is one to five words and no more than 88 characters;
// entry.txt must be UTF-8 text of 1 to 88 characters, not only whitespace.
const wordCount = line.trim().split(/\s+/).length;
assert.ok(wordCount >= 1 && wordCount <= 5, `entry.txt gate is 1-5 words; this lie is ${wordCount} words`);
assert.ok(line.length >= 1 && line.length <= 88, `entry.txt gate is 1-88 characters; this lie is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
