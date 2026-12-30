// Prints the docs pages that the changes since a git ref reach, for E2E_ONLY (see e2e/only.mjs).
// Usage: E2E_ONLY=$(node e2e/affected.mjs [ref]) node e2e/sweep.mjs chromium
// The ref defaults to HEAD, so it covers the changes in the working tree. It prints "*" (every
// page) for a change that reaches the whole site, and "-" (no page) for a change that reaches none.
// The barrel (packages/svelte/src/index.ts) makes every demo depend on every component, so the
// links come from the imports between components and the names that each block uses.
import { execSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

const ref = process.argv[2] ?? "HEAD";
const lines = (cmd) => execSync(cmd, { encoding: "utf8" }).split("\n").filter(Boolean);
const changed = new Set([
  ...lines(`git diff --name-only ${ref}`),
  ...lines("git ls-files --others --exclude-standard"),
]);
const read = (f) => readFileSync(f, "utf8");
const ls = (dir) => readdirSync(dir);
const compDir = "packages/svelte/src/components";
const docs = "apps/docs";
const blockDir = "apps/docs/blocks";

const src = Object.fromEntries(
  ls(compDir)
    .filter((f) => /^Bless\w+\.svelte$/.test(f))
    .map((f) => [f.replace(".svelte", ""), read(`${compDir}/${f}`)]),
);
const pageOf = new Map();
for (const f of ls(`${docs}/components`).filter((f) => /\.md$/.test(f)))
  for (const m of read(`${docs}/components/${f}`).matchAll(/<PropsTable name="(Bless\w+)"/g))
    pageOf.set(m[1], `/components/${f.replace(/\.md$/, "")}`);
const blocks = Object.fromEntries(
  ls(blockDir)
    .filter((d) => !d.includes("."))
    .map((d) => [
      d,
      readdirSync(`${blockDir}/${d}`, { recursive: true })
        .filter((f) => /\.(svelte|ts)$/.test(f))
        .map((f) => read(`${blockDir}/${d}/${f}`))
        .join("\n"),
    ]),
);

const pages = new Set();
const reached = new Set();
let everything = false;
function reach(name) {
  if (reached.has(name)) return;
  reached.add(name);
  for (const [other, text] of Object.entries(src))
    if (text.includes(`./${name}.svelte`)) reach(other);
}
const importers = (path) =>
  Object.entries(src)
    .filter(([, text]) => text.includes(path))
    .forEach(([name]) => reach(name));

for (const f of changed) {
  let m;
  if (/\.test\.ts$|^e2e\/|\.md$/.test(f) && !f.startsWith("apps/docs/")) continue;
  if (/^apps\/docs\/\.vitepress\/(meta|blocks)\.json$|^apps\/docs\/public\//.test(f)) continue;
  if ((m = f.match(/^packages\/svelte\/src\/components\/(Bless\w+)\.svelte$/))) reach(m[1]);
  else if ((m = f.match(/^packages\/svelte\/src\/components\/(\w+)\.(ts|css)$/)))
    importers(`./${m[1]}`);
  else if ((m = f.match(/^packages\/svelte\/src\/runes\/(\w+)/))) {
    importers(m[1]);
    for (const [slug, text] of Object.entries(blocks))
      if (text.includes(m[1])) pages.add(`/blocks/${slug}`);
    for (const dir of ["guide", "id/guide"])
      for (const g of ls(`${docs}/${dir}`).filter((g) => /\.md$/.test(g)))
        if (read(`${docs}/${dir}/${g}`).includes(m[1]))
          pages.add(`/${dir}/${g.replace(/\.md$/, "")}`);
  } else if ((m = f.match(/^apps\/docs\/blocks\/([\w-]+)\//))) pages.add(`/blocks/${m[1]}`);
  else if (
    (m = f.match(/^apps\/docs\/((?:id\/)?(?:components|guide|design|blocks))\/([\w-]+)\.md$/))
  )
    pages.add(`/${m[1]}/${m[2] === "index" ? "" : m[2]}`);
  else if ((m = f.match(/^apps\/docs\/demos\/(\w+)\.svelte$/))) {
    for (const d of ls(`${docs}/components`).filter((d) => /\.md$/.test(d)))
      if (read(`${docs}/components/${d}`).includes(m[1]))
        pages.add(`/components/${d.replace(/\.md$/, "")}`);
  } else everything = true;
}
for (const name of reached) {
  if (pageOf.has(name)) pages.add(pageOf.get(name));
  for (const [slug, text] of Object.entries(blocks))
    if (new RegExp(`\\b${name}\\b`).test(text)) pages.add(`/blocks/${slug}`);
}
// Both editions run the same demos and display the same API tables.
for (const page of [...pages]) {
  if (page.startsWith("/components/")) pages.add("/id" + page);
}
const list = [...pages].sort();
console.error(
  everything
    ? "affected: every page"
    : `affected: ${list.length} pages${list.length ? `\n  ${list.join("\n  ")}` : ""}`,
);
console.log(everything ? "*" : list.join(",") || "-");
