// Build both renderers' inputs once. No dictionaries or DOM translations run in the browser.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { parse } from "svelte/compiler";

const docs = resolve(import.meta.dirname, "../../docs");
const meta = JSON.parse(readFileSync(resolve(docs, ".vitepress/meta.json"), "utf8"));
const defaults = JSON.parse(readFileSync(resolve(import.meta.dirname, "../id/defaults.json"), "utf8"));
const output = resolve(docs, "id/examples");

export function writeExamples() {
  rmSync(output, { recursive: true, force: true });
  writeEdition("blocks");
  writeEdition("demos");
  const site = readFileSync(resolve(docs, ".vitepress/islands/SiteFull.svelte"), "utf8");
  writeFileSync(resolve(output, "SiteFull.svelte"), site.replace("../../blocks/", "./blocks/").replace('lang="en"', 'lang="id"'));
}

function writeEdition(folder) {
  const root = resolve(docs, folder);
  const catalog = JSON.parse(readFileSync(resolve(import.meta.dirname, "../id", folder + ".json"), "utf8"));
  const pending = new Set(Object.keys(catalog));
  for (const path of readdirSync(root, { recursive: true })) {
    if (!/\.(ts|svelte)$/.test(path) || path.endsWith("meta.ts")) continue;
    const file = path.replaceAll("\\", "/");
    if (file.endsWith("Id.svelte")) continue;
    const source = readFileSync(resolve(root, path), "utf8").replaceAll('"../.vitepress/', '"../../../.vitepress/');
    const local = translate(source, file, catalog[file] ?? {});
    pending.delete(file);
    const dest = resolve(output, folder, path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, local);
  }
  if (pending.size) throw new Error("Missing examples: " + [...pending].join(", "));
}

function translate(source, file, messages) {
  const script = file.endsWith(".ts");
  const prefix = '<script lang="ts">';
  const code = script ? prefix + source + "</script>" : source;
  const ast = parse(code, { modern: true });
  const edits = [];
  const pending = new Set(Object.keys(messages));
  visit(ast);
  if (pending.size) throw new Error(file + " has stale translations: " + [...pending].join(", "));

  let local = source;
  for (const { start, end, text } of edits.sort((a, b) => b.start - a.start)) {
    local = local.slice(0, start) + text + local.slice(end);
  }
  // A standalone demo must also work when copied out of the docs.
  if (!script && (!file.includes("/") || file.endsWith("/index.svelte")) && !source.includes("provideLabels(")) {
    local = withLabels(local);
  }
  return local.replaceAll('withBase("/components/', 'withBase("/id/components/');

  // Only whole text nodes, strings and static parts of template literals can
  // match. A label cannot rewrite an identifier, a comment or a CSS selector.
  function visit(node) {
    if (!node || typeof node !== "object") return;
    if (node.type === "ImportDeclaration") return;
    // A language switcher's current value can change, its option codes must stay stable.
    if (node.type === "Property" && node.key?.name === "code") return;
    if (node.type === "Component") {
      const start = node.start + 1 + node.name.length;
      const text = localDefaults(node);
      if (text) edits.push({ start, end: start, text });
    }
    if (node.type === "Literal" && typeof node.value === "string") return record(node, 1);
    if (node.type === "Text" || node.type === "TemplateElement") return record(node, 0);
    if (node.type === "Attribute" && ["id", "class", "style", "href", "src", "variant"].includes(node.name)) return;
    for (const key in node) {
      if (key !== "loc" && key !== "css" && key !== "metadata") visit(node[key]);
    }
  }

  function record(node, quote) {
    const raw = code.slice(node.start + quote, node.end - quote);
    const text = raw.trim();
    const scoped = node.type + ":" + text;
    const key = Object.hasOwn(messages, scoped) ? scoped : text;
    if (!Object.hasOwn(messages, key)) return;
    const start = node.start + quote + raw.indexOf(text) - (script ? prefix.length : 0);
    edits.push({ start, end: start + text.length, text: messages[key] });
    pending.delete(key);
  }
}

function withLabels(source) {
  const provider = '  import { labelsId, provideLabels } from "blessing-ui";\n  provideLabels(labelsId);';
  if (!source.includes("<script")) return `<script lang="ts">\n${provider}\n</script>\n\n${source}`;
  return source.replace(/<script[^>]*>/, (open) => open + "\n" + provider);
}

// Some defaults live outside the published label pack. Keep explicit props and spreads intact.
function localDefaults(node) {
  if (node.attributes.some((attr) => attr.type === "SpreadAttribute")) return "";
  const props = { ...defaults[node.name] };
  if (meta[node.name]?.props.some((prop) => prop.name === "locale")) props.locale = "id-ID";
  return Object.entries(props)
    .filter(([name]) => !node.attributes.some((attr) => attr.name === name))
    .map(([name, value]) => {
      const literal = JSON.stringify(value);
      const attribute = typeof value === "string" && !/["&{]/.test(value) ? literal : `{${literal}}`;
      return ` ${name}=${attribute}`;
    })
    .join("");
}
