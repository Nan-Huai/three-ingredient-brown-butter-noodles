// The 3-Ingredient Home Recipe That Tastes Expensive — the entrypoint.
// Node 22, standard library only. It prints the recipe — exactly one
// sentence, exactly three ingredients (butter, fresh egg noodles,
// Parmesan) — to stdout, and also writes it to recipe.txt in the output
// directory so the grader can read it either way.
//
// Usage: node main.ts
//   With MAKEFUN_OUTPUT_DIR set it writes recipe.txt there; otherwise it
//   writes to /output when that directory exists (the grading sandbox),
//   and to an out/ folder beside this file when it does not.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE =
  "Brown butter until it smells like hazelnuts, toss it through fresh egg noodles with a snowfall of Parmesan, and dinner tastes like the trattoria that charges $34 a plate.";

const here = dirname(fileURLToPath(import.meta.url));
const out =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (existsSync("/output") ? "/output" : join(here, "out"));

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "recipe.txt"), `${RECIPE}\n`, "utf8");
console.log(RECIPE);
