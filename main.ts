// One-Line Recipe for the Perfect Pancakes
// The trick is the double pour: 30ml of batter on med-low, then the
// same again on top at 30 seconds, so each cake cooks tall in two
// layers. A stiff-whipped white folded in last does the lifting.
// In the line, t means teaspoon and T means tablespoon, the usual
// cookbook shorthand, so every amount stays measurable as written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe =
  "Mix 150g flour:180ml buttermilk, 2t baking powder, ¼t soda, 1T sugar, ½t salt, yolk, 2T butter; rest 10min, fold stiff white, pour 30ml med-low, repeat atop at 30s, flip when bubbles pop, 1min more.";

// The gate: one UTF-8 line of 1-200 characters, not only white space.
// The brief: one sentence only, no title, no list, no explanation.
if (recipe.length < 1 || recipe.length > 200) {
  throw new Error(`recipe must be 1-200 characters, got ${recipe.length}`);
}
if (recipe.trim().length === 0 || /[\r\n]/.test(recipe)) {
  throw new Error("recipe must be a single non-blank line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, recipe, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// recipe above — one line, inside the 200-character gate, and carrying
// the elements the brief asks for: the flour-to-liquid ratio, the
// leavening with its acid, the rest, the pan heat, the bubble cue,
// and the double-pour trick.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== recipe) {
  throw new Error("read-back mismatch: entry.txt is not the recipe");
}
for (const needle of ["150g flour:180ml buttermilk",
                      "2t baking powder", "¼t soda",
                      "rest 10min", "fold stiff white",
                      "pour 30ml med-low", "repeat atop at 30s",
                      "flip when bubbles pop", "1min more"]) {
  if (!written.includes(needle)) {
    throw new Error(`read-back check failed: missing ${needle}`);
  }
}
if (written.length > 200 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: length or line count");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);
