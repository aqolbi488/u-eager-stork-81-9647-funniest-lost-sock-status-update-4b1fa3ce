import { mkdirSync, writeFileSync } from "node:fs";

// One status update from a lost sock that ended up somewhere it should
// not be: inside the vacuum, keeping a day count and reporting back.
// Deadpan, one sentence, one concrete image and one sharp twist, with
// the sting saved for the last few words. No explanation.
const STATUS =
  "Day 12 in the vacuum: I met every crumb you pretended to pick up.";

// Defensive gate: the entry must be UTF-8 text of 1 to 120 characters,
// not only white space, on a single line. Fail loudly instead of
// writing a broken entry.
if (
  !STATUS.trim() ||
  STATUS.includes("\n") ||
  STATUS.length < 1 ||
  STATUS.length > 120
) {
  console.error(
    "invalid status update: must be a single non-blank line of 1-120 characters",
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STATUS, "utf8");
