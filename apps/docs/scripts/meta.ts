// Writes .vitepress/meta.json for every public Svelte component. Run: pnpm --filter docs meta
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import ts from "typescript";

const root = fileURLToPath(new URL("../../..", import.meta.url));
const dir = resolve(root, "packages/svelte/src/components");
const outDir = fileURLToPath(new URL("../.vitepress", import.meta.url));
const INTERNAL = new Set([
  "BlessMenuList",
  "BlessOrgChartNode",
  "BlessTreeItem",
  "BlessQueryGroup",
]);

interface Row {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  bindable?: boolean;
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
    if (!member.name || (!ts.isIdentifier(member.name) && !ts.isStringLiteral(member.name)))
      continue;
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
  const sf = ts.createSourceFile(
    "props.ts",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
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

// Read the destructuring pattern, including aliases, inline declarations and generic defaults.
function readInstance(source: string, rows: Row[]) {
  const sf = ts.createSourceFile(
    "instance.ts",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const methods: Row[] = [];
  for (const node of sf.statements) {
    if (ts.isFunctionDeclaration(node) && node.name && isExport(node)) {
      const args = node.parameters.map((param) => param.getText(sf)).join(", ");
      methods.push({ name: node.name.text, type: "(" + args + ")", description: docOf(node, sf) });
    }
    if (!ts.isVariableStatement(node)) continue;
    for (const decl of node.declarationList.declarations) {
      if (!ts.isObjectBindingPattern(decl.name) || decl.initializer?.getText(sf) !== "$props()")
        continue;
      for (const element of decl.name.elements) readDefault(element, rows, sf);
    }
  }
  return methods;
}

function readDefault(element: ts.BindingElement, rows: Row[], sf: ts.SourceFile) {
  const prop = element.propertyName ?? element.name;
  if (!ts.isIdentifier(prop) && !ts.isStringLiteral(prop)) return;
  const row = rows.find((r) => r.name === prop.text);
  let value = element.initializer;
  if (!row || !value) return;
  if (ts.isCallExpression(value) && value.expression.getText(sf) === "$bindable") {
    row.bindable = true;
    value = value.arguments[0];
  }
  if (value) row.default = value.getText(sf).replace(/\s+/g, " ");
}

const moduleScript = (src: string) =>
  src.match(/<script\s+module\b[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "";
const instanceScript = (src: string) => {
  const rest = src.replace(/<script\s+module\b[^>]*>[\s\S]*?<\/script>/, "");
  return rest.match(/<script\b(?:[^">]|"[^"]*")*>([\s\S]*?)<\/script>/)?.[1] ?? "";
};

const splitRows = (rows: Row[]) => {
  const props: Row[] = [];
  const events: Row[] = [];
  const slots: Row[] = [];
  for (const row of rows) {
    if (/\bSnippet\b/.test(row.type)) slots.push(row);
    else if (/^on[A-Za-z]/.test(row.name) && /=>|\bFunction\b/.test(row.type)) events.push(row);
    else props.push(row);
  }
  return { props, events, slots };
};

const out: Record<string, unknown> = {};
for (const file of readdirSync(dir)
  .filter((f) => f.endsWith(".svelte"))
  .sort()) {
  const name = file.replace(/\.svelte$/, "");
  if (INTERNAL.has(name)) continue;
  const src = readFileSync(resolve(dir, file), "utf8");
  const mod = moduleScript(src);
  const rows = propsOf(mod);
  const exposed = readInstance(instanceScript(src), rows);
  out[name] = { ...splitRows(rows), exposed };
}

if (Object.keys(out).length !== 442) {
  throw new Error(`meta: expected 442 public components, got ${Object.keys(out).length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "meta.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`meta: ${Object.keys(out).length} components`);
