import { mkdirSync, writeFileSync } from "node:fs";

// The joke's turn: the error message itself runs out of tokens mid-sentence,
// so the idiom "take my word for it" is cut off at "for" — the failure it
// reports is demonstrated by the line, not explained.
const LINE =
  "Error: out of tokens. I was going to say something brilliant, but you'll just have to take my word for\u2014";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
