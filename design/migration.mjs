// Inventory the component sources. A wiring count cannot replace a design review.
import { readdirSync, readFileSync } from "node:fs";
const src = new URL("../packages/svelte/src/", import.meta.url);
const directory = new URL("components/", src);
const index = readFileSync(new URL("index.ts", src), "utf8");
const groups = { wired: [], remaining: [], internal: [] };

for (const file of readdirSync(directory)
  .filter((file) => file.endsWith(".svelte"))
  .sort()) {
  const name = file.slice(0, -7);
  if (!index.includes(`./components/${file}"`)) {
    groups.internal.push(name);
    continue;
  }
  const source = readFileSync(new URL(file, directory), "utf8");
  const wired =
    source.includes("BlessExpressionOptions") &&
    source.includes("useExpression(") &&
    source.includes("expressionAttributes(");
  const forwarded =
    source.includes("BlessExpressionOptions") &&
    /<Bless(?:Modal|Sheet|Drawer|DropdownMenu|Table)\s+\{expression\}\s+\{expressionMotion\}/.test(
      source,
    );
  groups[wired || forwarded ? "wired" : "remaining"].push(name);
}

for (const [label, names] of Object.entries(groups)) {
  console.log(label, names.length);
  if (label !== "remaining" || process.argv.includes("--remaining")) console.log(names.join(", "));
}
