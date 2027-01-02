import { execSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";

const dist = "dist";
const coreDist = join(dist, "_core");

// 1. Remove test files that svelte-package copied into dist
removeTests(dist);

// 2. Compile @blessing-ui/core TS files into dist/_core (zero external core dep on npm)
execSync("pnpm exec tsc -p tsconfig.core.json", { stdio: "inherit" });

// 3. Copy tokens.css and shared/component BEM stylesheets
cpSync("../core/tokens.css", join(dist, "tokens.css"));
cpSync("../core/src/styles", join(coreDist, "styles"), { recursive: true });

// Keep the complete public tokens.css and no-bundler sheet. In the automatic
// Svelte entry, only list, chart and voice consumers need sequence motion.
splitSequenceMotion();

// 4. Rewrite all @blessing-ui/core/* specifiers in dist/ to relative paths
rewriteCoreImports(dist);

// 5. Assemble dist/blessing-ui.css for no-bundler / import-everything consumers
const cssParts = [readFileSync(join(dist, "tokens.css"), "utf8")];
for (const shared of [
  "sr.css",
  "chart.css",
  "field.css",
  "choice.css",
  "converter.css",
  "check-target.css",
  "reveal.css",
  "reference.css",
  "code-copy.css",
  "dialog.css",
  "spin.css",
  "form-expressions.css",
  "navigation-expressions.css",
  "data-expressions.css",
  "component-expressions.css",
]) {
  const p = join(coreDist, "styles", shared);
  if (existsSync(p)) cssParts.push(readFileSync(p, "utf8"));
}
const compDir = join(dist, "components");
let linked = 0;
if (existsSync(compDir)) {
  for (const name of dependencyOrder(compDir)) {
    const cssPath = join(coreDist, "styles/components", `${name}.css`);
    if (existsSync(cssPath)) {
      cssParts.push(readFileSync(cssPath, "utf8"));
      linked++;
    }
  }
}
writeFileSync(join(dist, "blessing-ui.css"), cssParts.join("\n"));

// 6. Copy Svelte blocks when apps/docs/blocks exists
const blocksDir = "../../apps/docs/blocks";
const blocksJson = "../../apps/docs/.vitepress/blocks.json";
if (existsSync(blocksDir) && existsSync(blocksJson)) {
  cpSync(blocksDir, join(dist, "blocks"), {
    recursive: true,
    filter: (p) => !p.endsWith(".md") && !p.endsWith(".mdx") && !p.endsWith("meta.ts"),
  });
  cpSync(blocksJson, join(dist, "blocks/blocks.json"));
}

// 7. Guard: zero @blessing-ui/core imports may remain in shipped dist/
const leftovers = findCoreSpecifiers(dist);
if (leftovers.length) {
  throw new Error(`postbuild: unresolved @blessing-ui/core imports in:\n${leftovers.join("\n")}`);
}

console.log(
  `postbuild: bundled core + ${linked} component stylesheets, wrote dist/blessing-ui.css (${(cssParts.join("\n").length / 1024).toFixed(0)} KB)`,
);

function splitSequenceMotion() {
  const tokens = readFileSync(join(dist, "tokens.css"), "utf8");
  const start = tokens.indexOf("/* ---- sequence motion ---- */");
  const end = tokens.indexOf("/* ---- end sequence motion ---- */");
  if (start < 0 || end < start) throw new Error("Missing sequence motion in tokens.css");
  writeFileSync(join(dist, "style.css"), tokens.slice(0, start) + tokens.slice(end));
  writeFileSync(join(dist, "sequence.css"), tokens.slice(start, end));

  const components = join(dist, "components");
  for (const file of readdirSync(components)) {
    if (!file.endsWith(".svelte")) continue;
    const path = join(components, file);
    const source = readFileSync(path, "utf8");
    const css = join(coreDist, "styles/components", file.replace(".svelte", ".css"));
    const styles = existsSync(css) ? readFileSync(css, "utf8") : "";
    if (!/bless-stagger|styles\/chart\.css/.test(source) && !/bless-(voice|draw|grow)\b/.test(styles)) continue;
    writeFileSync(path, source.replace(/<script[^>]*>/, '$&\n  import "../sequence.css";'));
  }
}

// Child components come before their parents, as with per-component imports.
// Thus a parent rule (.bless-button) wins over a child rule (.bless-skew).
function dependencyOrder(dir) {
  const names = readdirSync(dir)
    .filter((x) => x.endsWith(".svelte"))
    .map((x) => x.replace(/\.svelte$/, ""))
    .sort();
  const known = new Set(names);
  const order = [];
  const seen = new Set();
  const visit = (name) => {
    if (seen.has(name)) return;
    seen.add(name);
    const src = readFileSync(join(dir, `${name}.svelte`), "utf8");
    for (const m of src.matchAll(/from\s+["']\.\/(\w+)\.svelte["']/g)) {
      if (known.has(m[1])) visit(m[1]);
    }
    order.push(name);
  };
  for (const name of names) visit(name);
  return order;
}

function removeTests(dir) {
  for (const f of walk(dir)) {
    if (/\.test\.(js|ts|d\.ts|svelte\.js|svelte\.d\.ts)$/.test(f)) {
      rmSync(f, { force: true });
    }
  }
}

function rewriteCoreImports(dir) {
  const re = /(["'])@blessing-ui\/core\/([^"']+)\1/g;
  for (const f of walk(dir)) {
    if (!/\.(svelte|js|d\.ts|css)$/.test(f)) continue;
    const raw = readFileSync(f, "utf8");
    if (!raw.includes("@blessing-ui/core/")) continue;
    const next = raw.replace(re, (_, quote, sub) => {
      if (sub === "tokens.css") return `${quote}${toRel(f, join(dist, "tokens.css"))}${quote}`;
      if (sub.startsWith("styles/")) return `${quote}${toRel(f, join(coreDist, sub))}${quote}`;
      const ext = f.endsWith(".d.ts") ? "" : ".js";
      return `${quote}${toRel(f, join(coreDist, `${sub}${ext}`))}${quote}`;
    });
    writeFileSync(f, next);
  }
}

function findCoreSpecifiers(dir) {
  return walk(dir).filter(
    (f) =>
      /\.(svelte|js|d\.ts|css)$/.test(f) && readFileSync(f, "utf8").includes("@blessing-ui/core"),
  );
}

function toRel(fromFile, target) {
  const rel = relative(dirname(fromFile), target).replace(/\\/g, "/");
  return rel.startsWith(".") ? rel : `./${rel}`;
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
