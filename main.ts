import { mkdirSync, writeFileSync } from "node:fs";

// One original roast of my own AI agent, a single line of at most
// 200 characters. The program's only job is to write that line,
// verbatim, to /output/entry.txt for the make.fun judge.
const ENTRY =
  "My agent spent 47 minutes planning how to rename one variable, renamed it back, and logged the day as a win.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
