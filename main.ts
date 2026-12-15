import { mkdirSync, writeFileSync } from "node:fs";

// The one text this fridge sends its owner at 3am.
// Voice: dry, slightly needy, and observant about the kitchen after
// midnight. The joke turns on a familiar ritual — opening the fridge
// again and again "just checking" — and on the quiet evidence that
// someone has been snacking: the noodles are untouched, but the
// shredded cheese keeps getting lighter. The fridge closes by
// refusing to cover for its owner.
const entry =
  "3:07am, third 'just checking' tonight. the noodles haven't moved, but the shredded cheese is lighter. I'm a fridge, not your alibi.";

// Output contract: one UTF-8 text, 1-160 characters, not only
// whitespace, written to /output/entry.txt with a trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
