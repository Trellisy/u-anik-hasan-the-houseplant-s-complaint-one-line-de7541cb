import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — one text, 16 words, 94 chars.
// The plant does not beg for water. It kept count: the owner charged a
// phone three times today and gave the plant nothing in seven days. The
// accusation lands as a roommate's deadpan "Your move" — the plant has
// evidence, and the strongest word, "roommate", closes the message.
const parts = [
  "You charged your phone three times today;",
  "I've had nothing in seven days.",
  "Your move, roommate.",
];
const MESSAGE = parts.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, MESSAGE, "utf8");

// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb: second in-session edit; entry unchanged, output identical.
