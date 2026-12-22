// This checks source wiring. It cannot determine whether a treatment tells the right story.
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const { parse } = createRequire(new URL("../packages/svelte/package.json", import.meta.url))(
  "svelte/compiler",
);
const src = new URL("../packages/svelte/src/", import.meta.url);
const directory = new URL("components/", src);
const blocks = new URL("../apps/docs/blocks/", import.meta.url);
const index = readFileSync(new URL("index.ts", src), "utf8");
const groups = { direct: [], forwarded: [], boundary: [], remaining: [], internal: [], blocks: [] };
const targets = new Map();

for (const file of readdirSync(directory)
  .filter((file) => file.endsWith(".svelte"))
  .sort()) {
  const name = file.slice(0, -7);
  if (!index.includes("./components/" + file + '"')) {
    groups.internal.push(name);
    continue;
  }
  const source = readFileSync(new URL(file, directory), "utf8");
  const forwarded = forwardedTargets(source);
  if (forwarded.length) targets.set(name, forwarded);
  groups[classify(source, forwarded)].push(name);
}

for (const slug of readdirSync(blocks).sort()) {
  const entry = new URL(slug + "/index.svelte", blocks);
  if (!existsSync(entry)) continue;
  const source = readFileSync(entry, "utf8");
  groups[classify(source, []) === "boundary" ? "blocks" : "remaining"].push("blocks/" + slug);
}

for (const [name, children] of targets) {
  for (const child of children) {
    if (![...groups.direct, ...groups.forwarded].includes(child))
      throw new Error(name + " forwards to " + child + " without a frame");
  }
}
console.log("wired", groups.direct.length + groups.forwarded.length + groups.boundary.length);
for (const [label, names] of Object.entries(groups)) {
  console.log(label, names.length);
  if (
    process.argv.includes("--all") ||
    (label === "remaining" && process.argv.includes("--remaining"))
  )
    console.log(names.join(", "));
}
if (groups.remaining.length) process.exitCode = 1;

function classify(source, forwarded) {
  if (
    !source.includes("BlessExpressionOptions") ||
    !/let\s*\{[^}]*\bexpression\b[^}]*\bexpressionMotion\b/.test(source)
  )
    return "remaining";
  if (source.includes("provideExpression(() => ({ expression, expressionMotion }))"))
    return "boundary";
  if (source.includes("useExpressionFrame(") && source.includes("{...expressionFrame()}"))
    return "direct";
  if (
    source.includes("useExpression(") &&
    source.includes("expressionAttributes(") &&
    source.includes("{...appearance}")
  )
    return "direct";
  return forwarded.length ? "forwarded" : "remaining";
}

function forwardedTargets(source) {
  const children = new Set();
  const { fragment } = parse(source, { modern: true });
  JSON.stringify(fragment, (_, node) => {
    if (node?.type === "Component" && node.name.startsWith("Bless")) {
      const names = node.attributes.map((attribute) => attribute.name);
      if (names.includes("expression") && names.includes("expressionMotion"))
        children.add(node.name);
    }
    return node;
  });
  return [...children];
}
