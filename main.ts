// Bitcoin Next Friday: One Number, One Reason
// u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c
//
// One line: a single exact Bitcoin USD price for Friday, Dec 18, 2026,
// plus the one reason behind it. The call was priced off the Dec 14 tape
// (BTC ~$47,700, rejected under $50,000, first ETF inflow week in six
// already fading Thu-Fri) and the dated Friday catalyst: triple witching
// with IBIT monthly options expiry the same day, so dealer hedging caps
// rallies into the print instead of letting price break the level that
// rejected it all week.
const ENTRY =
  "Bitcoin $47,850 on Friday, Dec 18 — expiry-day hedging into triple witching caps every rally below $50,000.";

import { mkdirSync, writeFileSync } from "node:fs";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1-160
// characters, not only white space. Fail loudly rather than ship an
// entry the sealed scorer would mark invalid.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-160 character gate (${chars} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
