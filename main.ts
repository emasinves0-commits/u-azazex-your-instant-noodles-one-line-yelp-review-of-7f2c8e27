// Your Instant Noodles' One-Line Yelp Review — entry writer.
//
// The pack has been boiled at 2:14am four nights this week, and a
// regular that loyal stops being a customer and starts being a
// relationship. The review keeps true Yelp furniture — the "Update:"
// header a returning reviewer files, the star rating folded into the
// complaint, the would-not-return closer — but the turn is the
// promotion nobody applied for: dinner has quietly become the
// emergency contact, the one number this life actually calls at 2am.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Update: fourth night this week, 2:14am. I am not dinner anymore, I am his emergency contact. One star, would not be boiled again.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
}

main();
