import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest text this dog would send: three minutes of abandonment,
// treated with the gravity of a hostage note and a last will.
const text =
  "you left at 8:04. it is 8:07. i wrote my will (the couch gets nothing) " +
  "and your slipper is in my mouth for safekeeping. hurry, the other one " +
  "looks nervous";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(text);
