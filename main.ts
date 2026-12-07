import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin fell from $61,243 on 1 Dec to $41,334 on 5 Dec — a 32% flush in four days — then bounced 14% to $46,969 by 7 Dec, up 6.1% in 24 hours (CoinGecko). Sellers capitulated at the low and buyers stepped in; a V, not a drift. The middle of the week's $41,334–$61,243 range is $51,289, and a market that flushes this hard and bounces this fast usually reverts toward that middle, not back to the extremes. Assumption: no new macro shock and no second leg below $44,000. Wrong if BTC closes a day under $44,000 or breaks the $41,334 low. Christmas Day 2026: $52,000, range $48,000–$56,000, 60% confidence.";

if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry must be 1-800 chars, got ${ENTRY.length}`);
}
if (!ENTRY.endsWith("60% confidence.")) {
  throw new Error("entry must end with the Christmas Day price call");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
