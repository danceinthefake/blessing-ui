// Converts Vue 3 SFCs used by docs blocks and demos into Svelte 5.
// Run: node apps/docs/scripts/vue-to-svelte.mjs blocks
//      node apps/docs/scripts/vue-to-svelte.mjs demos
import { createRequire } from "node:module";
import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
const pnpm = resolve(root, "node_modules/.pnpm");
const domDir = readdirSync(pnpm).find((n) => n.startsWith("@vue+compiler-dom@"));
const require = createRequire(
  resolve(pnpm, domDir, "node_modules/@vue/compiler-dom/package.json"),
);
const { parse } = require("@vue/compiler-dom");

const ELEMENT = 1;
const TEXT = 2;
const COMMENT = 3;
const INTERPOLATION = 5;
const ATTRIBUTE = 6;
const DIRECTIVE = 7;

const compDir = resolve(root, "packages/svelte/src/components");
const snippetProps = new Map();
const bindables = new Map();
for (const f of readdirSync(compDir)) {
  if (!f.endsWith(".svelte")) continue;
  const src = readFileSync(join(compDir, f), "utf8");
  const name = f.replace(/\.svelte$/, "");
  snippetProps.set(
    name,
    [...src.matchAll(/(\w+)\??:\s*Snippet/g)].map((m) => m[1]),
  );
  bindables.set(name, [...src.matchAll(/(\w+)\s*=\s*\$bindable/g)].map((m) => m[1]));
}

const warnings = [];

export function convertVue(source, filename = "component.vue") {
  const template = extractTag(source, "template");
  const script = extractTag(source, "script");
  const styles = extractStyles(source);
  const scriptBody = script ? script.body : "";
  const converted = convertScript(scriptBody);
  const markup = template
    ? emitList(parse(template.body, { comments: true }).children, converted.rename, new Set())
    : "";
  const style = styles
    .map((s) => s.replace(/:deep\(([^)]*)\)/g, "$1").replace(/>>>/g, " ").replace(/::v-deep/g, ""))
    .join("\n");
  const out = [];
  if (converted.code.trim()) out.push(`<script lang="ts">\n${converted.code.trim()}\n</script>`);
  out.push(markup.trim());
  if (style.trim()) out.push(`<style>\n${style.trim()}\n</style>`);
  let code = `${out.join("\n\n")}\n`.replaceAll(
    'import { withBase } from "vitepress";',
    "const withBase = (path: string) => path;",
  );
  code = code.replace(
    /(<script lang="ts">\n)const withBase = \(path: string\) => path;\n((?:import[\s\S]*?;\n)+)/,
    "$1$2const withBase = (path: string) => path;\n",
  );
  return { code, warnings: warnings.filter((w) => w.file === filename) };
}

function extractTag(source, tag) {
  const re = new RegExp(`<${tag}(\\s[^>]*)?>`, "i");
  const open = re.exec(source);
  if (!open) return null;
  const start = open.index + open[0].length;
    const closer = new RegExp(`</${tag}\\s*>`, "ig");
  const nested = new RegExp(`<${tag}(\\s[^>]*)?>`, "ig");
  if (tag === "script") {
    const end = source.indexOf(`</${tag}>`, start);
    return { attrs: open[1] ?? "", body: source.slice(start, end) };
  }
  let depth = 1;
  let i = start;
  while (depth > 0 && i < source.length) {
    nested.lastIndex = i;
    closer.lastIndex = i;
    const n = nested.exec(source);
    const c = closer.exec(source);
    if (!c) break;
    if (n && n.index < c.index) {
      depth++;
      i = n.index + n[0].length;
    } else {
      depth--;
      i = c.index + c[0].length;
      if (depth === 0) return { attrs: open[1] ?? "", body: source.slice(start, c.index) };
    }
  }
  return null;
}

function extractStyles(source) {
  const out = [];
  const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = re.exec(source))) out.push(m[1]);
  return out;
}

function convertScript(src) {
  const rename = {};
  let code = src.replace(/import\s*(?:type\s*)?\{[^}]*\}\s*from\s*["']vue["'];?\n?/g, "");
  code = code.replace(/import\s+[A-Za-z_$][\w$]*\s+from\s*["']vue["'];?\n?/g, "");
  code = code.replace(/from\s+["']@unovis\/vue["']/g, 'from "@unovis/svelte"');
  code = code.replace(/\.vue(["'])/g, ".svelte$1");
  code = code.replace(/from\s+["'](\.\/use[\w]+)["']/g, 'from "$1.svelte"');

  const props = [];
  const propTypes = [];
  const definePropsMatch = code.match(
    /(?:const\s+(\w+)\s*=\s*|const\s*\{([^}]+)\}\s*=\s*)?defineProps\s*<\s*(\{[\s\S]*?\})\s*>\s*\(\s*\)\s*;?/,
  );
  if (definePropsMatch) {
    const typeBody = definePropsMatch[3];
    const names = propNames(typeBody);
    if (definePropsMatch[1] === "props" || !definePropsMatch[1]) {
      for (const n of names) props.push(n);
    }
    propTypes.push(typeBody.replace(/^\{/, "").replace(/\}$/, "").trim());
    code = code.replace(definePropsMatch[0], "");
    if (definePropsMatch[1] === "props") {
      code = code.replace(/\bprops\.(\w+)/g, "$1");
    }
  }

  const modelMatch = code.match(
    /const\s+(\w+)\s*=\s*defineModel(?:<([\s\S]*?)>)?\(\s*["'](\w+)["']\s*(?:,\s*(\{[\s\S]*?\}))?\s*\)\s*;?/,
  );
  if (modelMatch) {
    const type = modelMatch[2]?.trim();
    const name = modelMatch[3];
    const def = modelMatch[4]?.match(/default:\s*(\(\)\s*=>\s*\[[^\]]*\]|[^,}]+)/);
    const init = def ? def[1].replace(/^\(\)\s*=>\s*/, "") : "undefined";
    props.push(`${name} = $bindable(${init.trim()})`);
    if (type) propTypes.push(`${name}?: ${type}`);
    code = code.replace(modelMatch[0], "");
  }

  const emitMatch = code.match(
    /const\s+(\w+)\s*=\s*defineEmits\s*<\s*\{([\s\S]*?)\}\s*>\s*\(\s*\)\s*;?/,
  );
  if (emitMatch) {
    const emitName = emitMatch[1];
    const events = [...emitMatch[2].matchAll(/(\w+)\s*:\s*(\[[^\]]*\]|[^;]+)/g)];
    for (const ev of events) {
      const args = ev[2].trim();
      const cb = args === "[]" ? "() => void" : `(${args.slice(1, -1)}) => void`;
      props.push(`on${ev[1]}`);
      propTypes.push(`on${ev[1]}?: ${cb}`);
    }
    code = code.replace(emitMatch[0], "");
    code = code.replace(
      new RegExp(`\\b${emitName}\\(\\s*["'](\\w+)["']\\s*(?:,\\s*([\\s\\S]*?))?\\)`, "g"),
      (_, ev, arg) => (arg?.trim() ? `on${ev}?.(${arg.trim()})` : `on${ev}?.()`),
    );
  }

  let propsLine = "";
  if (props.length) {
    const typeLiteral = propTypes.filter(Boolean).join("; ");
    propsLine = `let { ${props.join(", ")} }${typeLiteral ? `: { ${typeLiteral} }` : ""} = $props();\n`;
  }

  const stateNames = new Set();
  const derivedNames = new Set();
  code = replaceAssigned(code, "shallowRef", (name, inner, typeArg) => {
    stateNames.add(name);
    return `let ${name} = $state${typeArg}(${inner})`;
  });
  code = replaceAssigned(code, "ref", (name, inner, typeArg) => {
    stateNames.add(name);
    return `let ${name} = $state${typeArg}(${inner})`;
  });
  code = replaceAssigned(code, "reactive", (name, inner) => {
    stateNames.add(name);
    return `let ${name} = $state(${inner})`;
  });
  code = replaceAssigned(code, "computed", (name, inner) => {
    derivedNames.add(name);
    const arrow = inner.trim();
    const body = arrow.match(/^(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*([\s\S]*)$/)?.[1]?.trim() ?? arrow;
    const derived = body.startsWith("{") ? `$derived.by(${arrow})` : `$derived(${body})`;
    return `const ${name} = ${derived}`;
  });
  code = replaceBareCalls(code, "watch", (inner) => {
    const args = splitTop(inner, ",");
    const source = args[0]?.trim() ?? "";
    const cb = args[1]?.trim() ?? "() => {}";
    const reads = trackSource(source);
    const fn = cb.includes("=>") || cb.startsWith("async") || cb.startsWith("function") ? cb : `() => (${cb})`;
    return `$effect(() => {\n${reads}    void (${fn})(${source});\n  })`;
  });

  code = code.replace(/const\s+(\w+)\s*=\s*useTemplateRef[\s\S]*?\);/g, (_, name) => {
    stateNames.add(name);
    return `let ${name} = $state();`;
  });
  code = code.replace(/\bonMounted\b/g, "onMount");
  code = code.replace(/\bonBeforeUnmount\b/g, "onDestroy");
  code = code.replace(/\bawait\s+nextTick\s*\(\s*\)/g, "await tick()");
  code = code.replace(/\bnextTick\s*\(/g, "tick().then(");

  for (const name of [...stateNames, ...derivedNames]) {
    code = code.replace(new RegExp(`\\b${name}\\.value\\b`, "g"), name);
  }
  code = code.replace(/\?\.\$el\./g, "?.");
  code = code.replace(/\.\$el\./g, ".");
  code = code.replace(/\.\$el\b/g, "");

  const uses = [];
  code = code.replace(
    /const\s*\{([^}]+)\}\s*=\s*(use[A-Za-z0-9_]*)\s*\(/g,
    (full, fields, fn, offset) => {
      const close = matchParen(code, offset + full.length - 1);
      if (close < 0) return full;
      const names = splitTop(fields, ",").map((p) => p.trim().split(":")[0].trim()).filter(Boolean);
      let alias = fn.replace(/^use/, "");
      alias = alias[0].toLowerCase() + alias.slice(1);
      if (names.includes(alias)) alias += "Api";
      for (const n of names) rename[n] = `${alias}.${n}`;
      uses.push({ start: offset, end: close + 1, text: `const ${alias} = ${fn}(` });
      return full;
    },
  );
  if (uses.length) {
    let next = "";
    let cursor = 0;
    for (const u of uses) {
      next += code.slice(cursor, u.start) + u.text;
      cursor = u.start + code.slice(u.start).match(/const\s*\{[^}]+\}\s*=\s*use[A-Za-z0-9_]*\s*\(/)[0].length;
    }
    next += code.slice(cursor);
    code = next;
  }
  code = replaceIdents(code, rename, new Set());
  const needs = [];
  if (/\bonMount\b/.test(code)) needs.push("onMount");
  if (/\bonDestroy\b/.test(code)) needs.push("onDestroy");
  if (/\btick\b/.test(code)) needs.push("tick");
  if (needs.length && !code.includes('from "svelte"')) {
    code = `import { ${needs.join(", ")} } from "svelte";\n${code}`;
  }
  if (propsLine) {
    const imports = code.match(/^(?:import[\s\S]*?;\n)+/);
    if (imports) code = `${imports[0]}${propsLine}${code.slice(imports[0].length)}`;
    else code = propsLine + code;
  }

  code = rewriteReturn(code, stateNames, derivedNames);

  return { code, rename };
}

function rewriteReturn(code, stateNames, derivedNames) {
  if (!stateNames.size && !derivedNames.size) return code;
  const start = code.lastIndexOf("return");
  if (start < 0) return code;
  const head = code.slice(start + "return".length).match(/^\s*\{/);
  if (!head) return code;
  const open = start + "return".length + head[0].length - 1;
  const close = matchDelim(code, open, "{", "}");
  if (close < 0) return code;
  const fields = splitTop(code.slice(open + 1, close), ",").map((p) => p.trim()).filter(Boolean);
  const body = fields
    .map((field) => {
      const name = field.split(":")[0].trim();
      if (!/^[A-Za-z_$][\w$]*$/.test(name)) return field;
      if (derivedNames.has(name)) return `get ${name}() { return ${name}; }`;
      if (stateNames.has(name)) return `get ${name}() { return ${name}; }, set ${name}(v) { ${name} = v; }`;
      return name;
    })
    .join(",\n    ");
  const end = code[close + 1] === ";" ? close + 2 : close + 1;
  return `${code.slice(0, start)}return {\n    ${body},\n  };${code.slice(end)}`;
}

function matchDelim(src, openIndex, openCh, closeCh) {
  let depth = 0;
  let quote = "";
  for (let i = openIndex; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === openCh) depth++;
    else if (c === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function replaceAssigned(src, name, build) {
  const re = new RegExp(`(?:const|let)\\s+(\\w+)\\s*=\\s*${name}\\b`, "g");
  const hits = [];
  let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length;
    let typeArg = "";
    if (src[i] === "<") {
      const end = matchAngle(src, i);
      if (end > i) {
        typeArg = src.slice(i, end + 1);
        i = end + 1;
      }
    }
    while (src[i] === " " || src[i] === "\n") i++;
    if (src[i] !== "(") continue;
    const close = matchParen(src, i);
    if (close < 0) continue;
    hits.push({ start: m.index, close, name: m[1], typeArg, inner: src.slice(i + 1, close) });
    re.lastIndex = close + 1;
  }
  let out = src;
  for (const hit of hits.reverse()) {
    out = out.slice(0, hit.start) + build(hit.name, hit.inner, hit.typeArg) + out.slice(hit.close + 1);
  }
  return out;
}

function replaceBareCalls(src, name, build) {
  const re = new RegExp(`\\b${name}\\s*\\(`, "g");
  const hits = [];
  let m;
  while ((m = re.exec(src))) {
    const open = m.index + m[0].length - 1;
    const close = matchParen(src, open);
    if (close < 0) continue;
    hits.push({ start: m.index, close, inner: src.slice(open + 1, close) });
    re.lastIndex = close + 1;
  }
  let out = src;
  for (const hit of hits.reverse()) {
    out = out.slice(0, hit.start) + build(hit.inner) + out.slice(hit.close + 1);
  }
  return out;
}

function matchAngle(src, openIndex) {
  let depth = 0;
  for (let i = openIndex; i < src.length; i++) {
    const c = src[i];
    if (c === "<") depth++;
    else if (c === ">") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function trackSource(source) {
  const s = source.trim();
  if (s.startsWith("[")) {
    const inner = s.slice(1, s.lastIndexOf("]"));
    return splitTop(inner, ",")
      .map((p) => `    void (${p.trim()});\n`)
      .join("");
  }
  if (s.startsWith("(") || s.startsWith("function")) return `    void (${s})();\n`;
  return `    void (${s});\n`;
}

function propNames(typeBody) {
  const inner = typeBody.trim().replace(/^\{/, "").replace(/\}$/, "");
  return splitTop(inner, ";")
    .flatMap((part) => splitTop(part, ","))
    .map((p) => p.trim().match(/^(\w+)\??\s*:/)?.[1])
    .filter(Boolean);
}


function emitList(nodes, rename, blocked) {
  let out = "";
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node.type !== ELEMENT || !dir(node, "if")) {
      out += emitNode(node, rename, blocked);
      continue;
    }
    const taken = takeIfChain(nodes, i);
    out += emitIfChain(taken.chain, rename, blocked);
    i = taken.next - 1;
  }
  return out;
}

function takeIfChain(nodes, start) {
  const chain = [nodes[start]];
  let j = start + 1;
  while (j < nodes.length) {
    const n = nodes[j];
    const blank = n.type === TEXT && !n.content.trim();
    const branch = n.type === ELEMENT && (dir(n, "else-if") || dir(n, "else"));
    if (!blank && !branch) break;
    if (branch) chain.push(n);
    j++;
  }
  return { chain, next: j };
}

function emitIfChain(chain, rename, blocked) {
  let out = "";
  chain.forEach((node, i) => {
    const iff = dir(node, "if");
    const elif = dir(node, "else-if");
    const open = iff ? `{#if ${renameExpr(expr(iff), rename, blocked)}}` : elif ? `{:else if ${renameExpr(expr(elif), rename, blocked)}}` : "{:else}";
    out += `${open}\n${emitElement(node, rename, blocked, true)}\n`;
    if (i === chain.length - 1) out += "{/if}\n";
  });
  return out;
}

function emitNode(node, rename, blocked) {
  if (node.type === TEXT) return (node.loc?.source ?? node.content ?? "").replace(/\{/g, "{'{'}");
  if (node.type === COMMENT) return `<!--${node.content}-->`;
  if (node.type === INTERPOLATION) return `{${renameExpr(expr(node.content), rename, blocked)}}`;
  if (node.type === ELEMENT) return emitElement(node, rename, blocked, false);
  return "";
}

function emitElement(node, rename, blocked, skipIf) {
  if (node.tagType === 3 || node.tag === "template") {
    const slot = dir(node, "slot");
    if (slot) return "";
    const loop = dir(node, "for");
    const inner = () => emitList(node.children, rename, blocked);
    if (loop) return emitEach(loop, node, inner, rename, blocked);
    return inner();
  }
  if (node.tag === "slot") return "";
  const loop = dir(node, "for");
  if (loop) return emitEach(loop, node, () => emitTag(node, rename, blocked), rename, blocked);
  return emitTag(node, rename, blocked);
}

function emitEach(loop, node, inner, rename, blocked) {
  const parsed = parseFor(expr(loop));
  if (!parsed) return inner();
  const list =
    /^\d+$/.test(parsed.list) ? `Array.from({ length: ${parsed.list} }, (_, n) => n + 1)` : renameExpr(parsed.list, rename, blocked);
  const next = new Set(blocked);
  next.add(parsed.item.replace(/[{}]/g, "").trim());
  if (parsed.index) next.add(parsed.index);
  const keyDir = dir(node, "bind") && node.props.find((p) => p.type === DIRECTIVE && p.name === "bind" && p.arg?.content === "key");
  const key = keyDir ? renameExpr(expr(keyDir), rename, next) : parsed.index || parsed.item;
  const idx = parsed.index ? `, ${parsed.index}` : "";
  return `{#each ${list} as ${parsed.item}${idx} (${key})}\n${inner()}\n{/each}\n`;
}

function emitTag(node, rename, blocked) {
  const snippets = [];
  const loose = [];
  const cells = [];
  for (const child of node.children) {
    const slot = child.type === ELEMENT && (child.tag === "template" || child.tagType === 3) ? dir(child, "slot") : null;
    if (!slot) {
      loose.push(child);
      continue;
    }
    const raw = slot.arg?.content || "default";
    if (raw.startsWith("cell-")) cells.push({ key: raw.slice(5), node: child });
    else snippets.push({ name: slotName(node.tag, raw), node: child });
  }
  if (cells.length) {
    const branches = cells
      .map((c, i) => {
        const kw = i === 0 ? "#if" : ":else if";
        return `{${kw} column.key === ${JSON.stringify(c.key)}}\n${emitList(c.node.children, rename, blockedParams(c.node, blocked))}`;
      })
      .join("");
    snippets.push({
      raw: `{#snippet cell({ column, value, row })}\n${branches}{:else}{value}\n{/if}\n{/snippet}\n`,
    });
  }
  const attrs = emitAttrs(node, rename, blocked);
  const name = node.tag === "component" ? null : node.tag;
  const isDir = node.tag === "component" ? dir(node, "bind") : null;
  const isExp = node.props.find((p) => p.type === DIRECTIVE && p.name === "bind" && p.arg?.content === "is");
  const openName = isExp ? "View" : name;
  const head = isExp
    ? `{#if true}{@const View = ${renameExpr(expr(isExp), rename, blocked)}}\n`
    : "";
  const tail = isExp ? "{/if}" : "";
  const kids =
    emitList(loose, rename, blocked) +
    snippets.map((s) => s.raw ?? emitSnippet(s.name, s.node, rename, blocked)).join("");
  const self = !kids.trim() && (node.isSelfClosing || node.children.length === 0);
  if (self) return `${head}<${openName}${attrs} />${tail}`;
  return `${head}<${openName}${attrs}>${kids}</${openName}>${tail}`;
}

function emitSnippet(name, node, rename, blocked) {
  const slot = dir(node, "slot");
  const params = slot?.exp?.content ? `(${slot.exp.content})` : "()";
  const blockedNext = blockedParams(node, blocked);
  const iff = dir(node, "if");
  const loop = dir(node, "for");
  let body = emitList(node.children, rename, blockedNext);
  if (iff) body = `{#if ${renameExpr(expr(iff), rename, blockedNext)}}\n${body}{/if}\n`;
  if (loop) body = emitEach(loop, node, () => body, rename, blockedNext);
  return `{#snippet ${name}${params}}\n${body}{/snippet}\n`;
}

function blockedParams(node, blocked) {
  const slot = dir(node, "slot");
  const next = new Set(blocked);
  const raw = slot?.exp?.content ?? "";
  const inner = raw.trim().replace(/^\{/, "").replace(/\}$/, "");
  if (!inner) return next;
  for (const part of splitTop(inner, ",")) {
    const bits = part.split(":");
    const local = (bits[1] ?? bits[0]).trim().replace(/=.*$/, "").trim();
    if (local) next.add(local);
  }
  return next;
}

function slotName(tag, raw) {
  if (raw === "default") return "children";
  const props = snippetProps.get(tag) ?? [];
  if (props.includes(raw)) return raw;
  if (props.includes(`${raw}Slot`)) return `${raw}Slot`;
  if (props.includes(`${raw}Snippet`)) return `${raw}Snippet`;
  if (props.includes(`${raw}Pane`)) return `${raw}Pane`;
  return raw;
}

function emitAttrs(node, rename, blocked) {
  const parts = [];
  for (const prop of node.props) {
    if (prop.type === ATTRIBUTE) {
      if (prop.name === "ref") {
        parts.push(` bind:this={${prop.value?.content ?? "el"}}`);
        continue;
      }
      if (prop.name === "key") continue;
      const attrName = componentProp(node, prop.name);
      if (prop.value == null) parts.push(` ${attrName}`);
      else parts.push(` ${attrName}=${JSON.stringify(prop.value.content)}`);
      continue;
    }
    if (prop.type !== DIRECTIVE) continue;
    if (prop.name === "if" || prop.name === "else" || prop.name === "else-if" || prop.name === "for" || prop.name === "slot")
      continue;
    if (prop.name === "bind" && prop.arg?.content === "key") continue;
    if (prop.name === "bind" && prop.arg?.content === "is") continue;
    if (prop.name === "bind" && !prop.arg) {
      parts.push(` {...${renameExpr(expr(prop), rename, blocked)}}`);
      continue;
    }
    if (prop.name === "bind") {
      const arg = prop.arg.content === "model-value" ? "value" : prop.arg.content;
      const key = componentProp(node, arg);
      const raw = expr(prop) || camelIdent(arg);
      const value = renameExpr(raw, rename, blocked);
      parts.push(` ${key}={${value}}`);
      continue;
    }
    if (prop.name === "on") {
      const eventName = prop.arg?.content ?? "";
      if (eventName === "update:model-value" || eventName === "update:modelValue") {
        const hasModel = node.props.some(
          (p) => p.type === DIRECTIVE && p.name === "bind" && p.arg?.content === "model-value",
        );
        if (hasModel) continue;
        parts.push(` onchange={${renameExpr(expr(prop), rename, blocked)}}`);
        continue;
      }
      const attr = eventAttr(prop, rename, blocked);
      if (attr) parts.push(` ${attr}`);
      continue;
    }
    if (prop.name === "model") {
      const arg = prop.arg?.content;
      const value = renameExpr(expr(prop), rename, blocked);
      const bind = arg || chooseBind(node, prop);
      parts.push(` bind:${bind}={${value}}`);
      continue;
    }
    if (prop.name === "show") {
      parts.push(` style:display={${renameExpr(expr(prop), rename, blocked)} ? undefined : "none"}`);
      continue;
    }
    if (prop.name === "html") {
      warnings.push({ file: "", msg: "v-html" });
      continue;
    }
    warnings.push({ file: "", msg: `unhandled v-${prop.name}` });
  }
  return parts.join("");
}

function chooseBind(node) {
  const type = node.props.find((p) => p.type === ATTRIBUTE && p.name === "type")?.value?.content;
  if (node.tag === "input" && (type === "checkbox" || type === "radio")) return "checked";
  if (node.tag === node.tag.toLowerCase() && node.tag !== "component") return "value";
  const explicit = node.props
    .filter((p) => p.type === DIRECTIVE && p.name === "model" && p.arg?.content)
    .map((p) => p.arg.content);
  const names = bindables.get(node.tag) ?? [];
  const preferred = ["value", "open", "checked", ...names];
  return preferred.find((n) => names.includes(n) && !explicit.includes(n)) || names[0] || "value";
}

function camelIdent(name) {
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function componentProp(node, name) {
  if (!/^[A-Z]/.test(node.tag ?? "")) return name;
  if (name.startsWith("aria-") || name.startsWith("data-")) return name;
  return camelIdent(name);
}

function eventAttr(prop, rename, blocked) {
  let event = prop.arg?.content ?? "click";
  if (event.startsWith("update:")) event = camelIdent(event.slice("update:".length));
  else event = camelIdent(event);
  const mods = prop.modifiers ?? [];
  let handler = expr(prop);
  handler = renameExpr(handler || "", rename, blocked).replaceAll("$event", "e");
  const guards = [];
  if (mods.includes("enter")) guards.push(`e.key !== "Enter"`);
  if (mods.includes("esc") || mods.includes("escape")) guards.push(`e.key !== "Escape"`);
  if (mods.includes("exact")) guards.push(`e.altKey || e.ctrlKey || e.metaKey || e.shiftKey`);
  if (mods.includes("prevent")) guards.push(null);
  const attr = `on${event}`;
  const bare = /^[A-Za-z_$][\w$.]*$/.test(handler);
  const call = !handler
    ? ""
    : /=>/.test(handler) || bare
      ? handler.includes("=>")
        ? handler
        : `${handler}(e)`
      : `(() => { ${handler} })()`;
  if (!mods.length && handler && (/=>/.test(handler) || bare)) {
    return `${attr}={${handler}}`;
  }
  const lines = [];
  if (mods.includes("self")) lines.push("if (e.target !== e.currentTarget) return;");
  if (guards.filter(Boolean).length) lines.push(`if (${guards.filter(Boolean).join(" || ")}) return;`);
  if (mods.includes("prevent")) lines.push("e.preventDefault();");
  if (mods.includes("stop")) lines.push("e.stopPropagation();");
  if (call) lines.push(call.endsWith(")") && !call.startsWith("(") ? `${call};` : call);
  return `${attr}={(e) => { ${lines.join(" ")} }}`;
}

function parseFor(exp) {
  const m = exp.match(/^(.*?)\s+(?:in|of)\s+([\s\S]+)$/);
  if (!m) return null;
  let left = m[1].trim();
  if (left.startsWith("(") && left.endsWith(")")) left = left.slice(1, -1);
  const parts = splitTop(left, ",");
  return { item: parts[0].trim(), index: parts[1]?.trim(), list: m[2].trim() };
}

function dir(node, name) {
  return node.props?.find((p) => p.type === DIRECTIVE && p.name === name);
}

function expr(node) {
  if (!node) return "";
  const exp = node.exp ?? node.content ?? node;
  if (typeof exp === "string") return exp;
  if (typeof exp.content === "string") return exp.content;
  if (exp.content && typeof exp.content.content === "string") return exp.content.content;
  return "";
}

function renameExpr(code, rename, blocked) {
  if (!code) return code;
  let next = Object.keys(rename).length ? replaceIdents(code, rename, blocked) : code;
  next = next.replace(
    /\bemit\(\s*["'](\w+)["']\s*(?:,\s*([\s\S]*?))?\)/g,
    (_, ev, arg) => (arg?.trim() ? `on${ev}?.(${arg.trim()})` : `on${ev}?.()`),
  );
  return next;
}

function replaceIdents(code, rename, blocked) {
  let out = "";
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    if (c === "`") {
      const parsed = scanTemplate(code, i, rename, blocked);
      out += parsed.text;
      i = parsed.end - 1;
      continue;
    }
    if (c === '"' || c === "'") {
      const end = scanString(code, i);
      out += code.slice(i, end);
      i = end - 1;
      continue;
    }
    if (c === "/" && code[i + 1] === "/") {
      const end = code.indexOf("\n", i);
      const stop = end < 0 ? code.length : end;
      out += code.slice(i, stop);
      i = stop - 1;
      continue;
    }
    if (c === "/" && code[i + 1] === "*") {
      const end = code.indexOf("*/", i + 2);
      const stop = end < 0 ? code.length : end + 2;
      out += code.slice(i, stop);
      i = stop - 1;
      continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      const m = code.slice(i).match(/^[A-Za-z_$][\w$]*/);
      const id = m[0];
      const prev = out.trimEnd().slice(-1);
      const next = code[i + id.length];
      const shorthand = (prev === "{" || prev === ",") && (next === "}" || next === ",");
      const key = prev !== "." && !blocked.has(id) && rename[id] && next !== ":" && !shorthand;
      const dropValue = key && code.startsWith(".value", i + id.length);
      out += key ? rename[id] : id;
      i += id.length - 1 + (dropValue ? ".value".length : 0);
      continue;
    }
    out += c;
  }
  return out;
}

function scanTemplate(code, i, rename, blocked) {
  let text = "`";
  let j = i + 1;
  while (j < code.length) {
    if (code[j] === "\\") {
      text += code[j] + (code[j + 1] ?? "");
      j += 2;
      continue;
    }
    if (code[j] === "`") return { text: `${text}\``, end: j + 1 };
    if (code[j] !== "$" || code[j + 1] !== "{") {
      text += code[j];
      j++;
      continue;
    }
    const k = readInterp(code, j + 2);
    text += `\${${replaceIdents(code.slice(j + 2, k), rename, blocked)}}`;
    j = k + 1;
  }
  return { text, end: code.length };
}

function readInterp(code, open) {
  let depth = 1;
  let k = open;
  while (k < code.length && depth) {
    if (code[k] === "{") depth++;
    else if (code[k] === "}") depth--;
    if (depth) k++;
  }
  return k;
}

function scanString(code, i) {
  const q = code[i];
  let j = i + 1;
  while (j < code.length) {
    if (code[j] === "\\") {
      j += 2;
      continue;
    }
    if (code[j] === q) return j + 1;
    j++;
  }
  return code.length;
}

function splitTop(input, sep) {
  const parts = [];
  let depth = 0;
  let start = 0;
  let quote = "";
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === ")" || c === "]" || c === "}") depth--;
    else if (c === sep && depth === 0) {
      parts.push(input.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(input.slice(start));
  return parts;
}

function matchParen(src, openIndex) {
  let depth = 0;
  let quote = "";
  for (let i = openIndex; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === "(") depth++;
    else if (c === ")") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

const cmd = process.argv[2];
if (cmd === "blocks") {
  const n = portTree(resolve(root, "docs/blocks"), resolve(root, "apps/docs/src/blocks"));
  console.log(`ported block files: ${n}`);
} else if (cmd === "demos") {
  const from = resolve(root, "docs/demos");
  const to = resolve(root, "apps/docs/src/demos");
  mkdirSync(to, { recursive: true });
  let n = 0;
  for (const name of readdirSync(from)) {
    if (!name.endsWith(".vue")) continue;
    const { code } = convertVue(readFileSync(join(from, name), "utf8"), name);
    writeFileSync(join(to, name.replace(/\.vue$/, ".svelte")), code);
    n++;
  }
  console.log(`ported demos: ${n}`);
}

function portTree(from, to) {
  mkdirSync(to, { recursive: true });
  let n = 0;
  for (const file of walk(from)) {
    const rel = relative(from, file);
    if (rel.endsWith(".md")) continue;
    if (rel.endsWith(".vue")) {
      const source = readFileSync(file, "utf8");
      const { code } = convertVue(source, rel);
      const dest = join(to, rel.replace(/\.vue$/, ".svelte"));
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
      n++;
      continue;
    }
    if (/\/use[A-Z].*\.ts$/.test(`/${rel}`) || rel.startsWith("use")) {
      const source = readFileSync(file, "utf8");
      const { code } = convertScript(source);
      const dest = join(to, rel.replace(/\.ts$/, ".svelte.ts"));
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code.trim() + "\n");
      n++;
      continue;
    }
    const dest = join(to, rel);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(file, dest);
  }
  return n;
}

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files.push(...walk(p));
    else files.push(p);
  }
  return files;
}
