import { mkdirSync, writeFileSync } from "node:fs";

// A stubborn driver blames the satellite instead of admitting the wrong turn.
// The joke lands because the GPS is treated as the one witness that cannot lie.
const ENTRY =
  "The satellite moved three metres left since the last update, so technically the road is exactly where I said it was — you are the one in the wrong field.";

// The bounty allows at most 200 characters for the whole line.
if (ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 200 limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
