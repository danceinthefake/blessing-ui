import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { catalogEntries, searchEntries } from "./prove-pages.mjs";

const kit = resolve(import.meta.dirname, "..");
const pub = resolve(kit, "../docs/public");
const stat = resolve(kit, "static");
mkdirSync(stat, { recursive: true });

function copyAssets(dir, root) {
  for (const name of readdirSync(dir)) {
    const from = join(dir, name);
    const info = statSync(from);
    if (info.isDirectory()) {
      copyAssets(from, root);
      continue;
    }
    const dest = join(stat, relative(root, from));
    mkdirSync(join(dest, ".."), { recursive: true });
    cpSync(from, dest);
  }
}
copyAssets(pub, pub);
writeStableStyle();

const pages = catalogEntries();
mkdirSync(resolve(kit, "src/lib"), { recursive: true });
writeFileSync(resolve(kit, "src/lib/catalog.json"), JSON.stringify(pages));
writeFileSync(join(stat, "search.json"), JSON.stringify(searchEntries()));
writeBlockSources();
console.log("pages", pages.length);

function writeStableStyle() {
  const from = resolve(kit, "vendor/assets");
  const assets = join(stat, "assets");
  mkdirSync(assets, { recursive: true });
  for (const name of readdirSync(from)) {
    if (name !== "docs.css" && !name.endsWith(".woff2")) continue;
    cpSync(join(from, name), join(assets, name));
  }
  cpSync(resolve(kit, "vendor/vp-icons.css"), join(stat, "vp-icons.css"));
}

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
