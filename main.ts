// A one-line excuse for being late to work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "ExcuseMe! drafts your late-to-work excuse in one tap — mine blamed my alarm, my bus, and my dignity, and only the alarm apologized.";

const characterCap = 160;
if (excuse.length === 0 || excuse.length > characterCap) {
  throw new Error(`excuse must be 1-${characterCap} characters`);
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`, "utf8");
console.log(excuse);
