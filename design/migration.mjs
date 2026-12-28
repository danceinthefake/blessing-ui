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
const owners = new Map();
const components = new Map();

for (const file of readdirSync(directory)
  .filter((file) => file.endsWith(".svelte"))
  .sort()) {
  const name = file.slice(0, -7);
  if (!index.includes("export { default as " + name + ' } from "./components/' + file + '"')) {
    groups.internal.push(name);
    continue;
  }
  const source = readFileSync(new URL(file, directory), "utf8");
  components.set(name, source);
  const forwarded = forwardedTargets(source);
  if (forwarded.length) targets.set(name, forwarded);
  groups[classify(source, forwarded)].push(name);
}

for (const helper of groups.internal) {
  for (const [parent, source] of components) {
    if (source.includes('from "./' + helper + '.svelte"')) owners.set(helper, parent);
  }
  if (!owners.has(helper)) groups.remaining.push(helper);
}

for (const slug of readdirSync(blocks).sort()) {
  const entry = new URL(slug + "/index.svelte", blocks);
  if (!existsSync(entry)) continue;
  const source = readFileSync(entry, "utf8");
  const name = "blocks/" + slug;
  groups[classify(source, []) === "boundary" ? "blocks" : "remaining"].push(name);
  for (const part of readdirSync(new URL(".", entry), { recursive: true })) {
    if (part === "index.svelte" || !part.endsWith(".svelte")) continue;
    if (source.includes('from "./' + part + '"')) owners.set(name + "/" + part, name);
    else groups.remaining.push(name + "/" + part);
  }
}

for (const name of groups.forwarded) checkFrame(name, []);
if (process.argv.includes("--all")) {
  for (const name of groups.forwarded)
    console.log(name, "forwards to", targets.get(name).join(", "));
  for (const [part, parent] of owners) console.log(part, "belongs to", parent);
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

function checkFrame(name, path) {
  if (groups.direct.includes(name)) return;
  if (!groups.forwarded.includes(name) || path.includes(name))
    throw new Error("No frame for " + [...path, name].join(" -> "));
  for (const child of targets.get(name)) checkFrame(child, [...path, name]);
}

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
