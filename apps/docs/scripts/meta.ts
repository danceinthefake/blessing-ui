// Writes src/generated/meta.json for every public Svelte component. Run: pnpm --filter docs meta
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import ts from "typescript";

const root = fileURLToPath(new URL("../../..", import.meta.url));
const dir = resolve(root, "packages/svelte/src/components");
const outDir = fileURLToPath(new URL("../src/generated", import.meta.url));
const INTERNAL = new Set(["BlessMenuList", "BlessOrgChartNode", "BlessTreeItem", "BlessQueryGroup"]);

interface Row {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  description: string;
}

const docOf = (node: ts.Node, sf: ts.SourceFile) => {
  const m = node.getFullText(sf).match(/\/\*\*([\s\S]*?)\*\//);
  return m ? m[1].replace(/^\s*\*\s?/gm, "").trim() : "";
};

const isExport = (node: ts.Node) =>
  (ts.canHaveModifiers(node) ? ts.getModifiers(node) : undefined)?.some(
    (m) => m.kind === ts.SyntaxKind.ExportKeyword,
  ) ?? false;

const membersOf = (members: ts.NodeArray<ts.TypeElement>, sf: ts.SourceFile): Row[] => {
  const rows: Row[] = [];
  for (const member of members) {
    if (!ts.isPropertySignature(member)) continue;
    if (!member.name || (!ts.isIdentifier(member.name) && !ts.isStringLiteral(member.name))) continue;
    rows.push({
      name: member.name.text,
      type: member.type ? member.type.getText(sf).replace(/\s+/g, " ").trim() : "unknown",
      required: !member.questionToken,
      description: docOf(member, sf),
    });
  }
  return rows;
};

const propsOf = (source: string): Row[] => {
  const sf = ts.createSourceFile("props.ts", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let rows: Row[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isInterfaceDeclaration(node) && node.name.text.endsWith("Props") && isExport(node)) {
      rows = membersOf(node.members, sf);
    } else if (
      ts.isTypeAliasDeclaration(node) &&
      node.name.text.endsWith("Props") &&
      isExport(node) &&
      ts.isTypeLiteralNode(node.type)
    ) {
      rows = membersOf(node.type.members, sf);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return rows;
};

const exposedOf = (source: string): Row[] => {
  const sf = ts.createSourceFile("mod.ts", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const rows: Row[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isFunctionDeclaration(node) && node.name && isExport(node) && !node.name.text.endsWith("Props")) {
      rows.push({ name: node.name.text, type: "function", description: docOf(node, sf) });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return rows.filter((r) => !r.name.endsWith("Props"));
};

const defaultsOf = (instance: string) => {
  const map = new Map<string, string>();
  const hit = instance.match(/let\s*\{([\s\S]*?)\}\s*(?::[\s\S]*?)?=\s*\$props\(\)/);
  if (!hit) return map;
  for (const line of hit[1].split("\n")) {
    const named = line.match(/^\s*([A-Za-z_][\w]*)\s*=\s*(.+?)\s*,?\s*$/);
    if (named) map.set(named[1], named[2].replace(/,$/, "").trim());
    const renamed = line.match(/^\s*class\s*:\s*\w+\s*=\s*(.+?)\s*,?\s*$/);
    if (renamed) map.set("class", renamed[1].replace(/,$/, "").trim());
  }
  return map;
};

const moduleScript = (src: string) => src.match(/<script\s+module\b[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "";
const instanceScript = (src: string) => {
  const rest = src.replace(/<script\s+module\b[^>]*>[\s\S]*?<\/script>/, "");
  return rest.match(/<script\b[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "";
};

const splitRows = (rows: Row[]) => {
  const props: Row[] = [];
  const events: Row[] = [];
  const slots: Row[] = [];
  for (const row of rows) {
    if (/\bSnippet\b/.test(row.type)) slots.push(row);
    else if (/^on[A-Z]/.test(row.name) && /=>|\bFunction\b/.test(row.type)) events.push(row);
    else props.push(row);
  }
  return { props, events, slots };
};

const out: Record<string, unknown> = {};
for (const file of readdirSync(dir).filter((f) => f.endsWith(".svelte")).sort()) {
  const name = file.replace(/\.svelte$/, "");
  if (INTERNAL.has(name)) continue;
  const src = readFileSync(resolve(dir, file), "utf8");
  const mod = moduleScript(src);
  const split = splitRows(propsOf(mod));
  const defaults = defaultsOf(instanceScript(src));
  for (const row of split.props) {
    const value = defaults.get(row.name);
    if (value) row.default = value;
  }
  out[name] = { ...split, exposed: exposedOf(mod) };
}

if (Object.keys(out).length !== 442) {
  throw new Error(`meta: expected 442 public components, got ${Object.keys(out).length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "meta.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`meta: ${Object.keys(out).length} components`);
