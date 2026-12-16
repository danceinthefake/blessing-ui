import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const kit = resolve(import.meta.dirname, "..");
const dist = resolve(kit, "../docs/dist");
const stat = resolve(kit, "static");
mkdirSync(stat, { recursive: true });

function copyAssets(dir) {
  for (const name of readdirSync(dir)) {
    const from = join(dir, name);
    const info = statSync(from);
    if (info.isDirectory()) {
      if (name === "assets") cpSync(from, join(stat, "assets"), { recursive: true });
      else copyAssets(from);
      continue;
    }
    if (name.endsWith(".html")) continue;
    const dest = join(stat, relative(dist, from));
    mkdirSync(join(dest, ".."), { recursive: true });
    cpSync(from, dest);
  }
}
copyAssets(dist);

const pages = [];
const search = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const from = join(dir, name);
    if (statSync(from).isDirectory()) {
      walk(from);
      continue;
    }
    if (!name.endsWith(".html") || name === "404.html") continue;
    const file = relative(dist, from);
    const bare = file.slice(0, -".html".length);
    const slug = bare === "index" ? "" : bare.endsWith("/index") ? bare.slice(0, -"/index".length) : bare;
    pages.push({ slug, file });
    const html = readFileSync(from, "utf8");
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/ \| Blessing UI$/, "") ?? slug;
    const headings = [...html.matchAll(/<h[123][^>]*>([^<]+)/g)].slice(0, 8).map((match) => match[1]);
    search.push({ url: "/" + slug, title, text: headings.join(" ") });
  }
}
walk(dist);
pages.sort((a, b) => a.slug.localeCompare(b.slug));
mkdirSync(resolve(kit, "src/lib"), { recursive: true });
writeFileSync(resolve(kit, "src/lib/catalog.json"), JSON.stringify(pages));
writeFileSync(join(stat, "search.json"), JSON.stringify(search));
writeBlockSources();
console.log("pages", pages.length);

function writeBlockSources() {
  const blocks = resolve(kit, "../docs/blocks");
  const out = join(stat, "block-src");
  mkdirSync(out, { recursive: true });
  for (const name of readdirSync(blocks)) {
    const dir = join(blocks, name);
    if (!statSync(dir).isDirectory()) continue;
    const files = {};
    collectBlockFiles(dir, dir, files);
    writeFileSync(join(out, `${name}.json`), JSON.stringify(files));
  }
}

function collectBlockFiles(root, dir, files) {
  for (const name of readdirSync(dir)) {
    const from = join(dir, name);
    if (statSync(from).isDirectory()) {
      collectBlockFiles(root, from, files);
      continue;
    }
    if (name === "meta.ts" || !/\.(svelte|ts)$/.test(name)) continue;
    files[relative(root, from).split("\\").join("/")] = readFileSync(from, "utf8");
  }
}
