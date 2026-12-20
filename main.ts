import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 160;
// Escalating emergencies in a believable dog voice, ending on the one
// disaster only a dog could cause and immediately forget.
const text =
  "pls come home. the vacuum is awake, the mailman touched OUR fence, and i buried your keys for safekeeping. location: secret. even from me.";

if (text.includes("\n") || text.includes("\r")) throw new Error("single line only");
if (text.length > CAP) throw new Error(`over cap: ${text.length} > ${CAP}`);

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), text + "\n", "utf8");
