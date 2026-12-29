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
writeRedirects(pages);
mkdirSync(resolve(kit, "src/lib"), { recursive: true });
writeFileSync(resolve(kit, "src/lib/catalog.json"), JSON.stringify(pages));
writeFileSync(join(stat, "search.json"), JSON.stringify(searchEntries()));
writeBlockSources();
console.log("pages", pages.length);

function writeRedirects(pages) {
  // Pages applies wildcards even when a translated file exists. Preserve old
  // guide URLs individually so each new translation automatically takes over.
  const routes = new Set(pages.map(({ slug }) => slug));
  const rules = [];
  for (const slug of routes) {
    if (!slug.startsWith("components/") || routes.has("id/" + slug)) continue;
    for (const suffix of ["", "/", ".html"]) {
      rules.push(`/id/${slug}${suffix} /${slug} 302`);
    }
  }
  const shared = readFileSync(join(pub, "_redirects"), "utf8");
  writeFileSync(join(stat, "_redirects"), [...rules, shared].join("\n"));
}

function writeStableStyle() {
  const from = resolve(kit, "vendor/assets");
  const assets = join(stat, "assets");
  mkdirSync(assets, { recursive: true });
  // The frozen shell starts with an older copy of the tokens. The live islands
  // need the same target sizes, field edges and motion settings as the library.
  const shell = readFileSync(join(from, "docs.css"), "utf8");
  const firstComponent = shell.indexOf(".bless-accordion{");
  if (!shell.startsWith(":root{--bless-color-text:") || firstComponent < 0) {
    throw new Error("Check the token boundary in the updated docs stylesheet");
  }
  const tokens = readFileSync(resolve(kit, "../../packages/core/tokens.css"), "utf8");
  // Frozen hover selectors would override today's pressed and accent fills.
  const button = shell.indexOf(".bless-button{", firstComponent);
  const modal = shell.indexOf(".bless-modal{", button);
  if (button < 0 || modal < 0) throw new Error("Check the Button boundary in the docs stylesheet");
  const buttonCss = readFileSync(resolve(kit, "../../packages/core/src/styles/components/BlessButton.css"), "utf8");
  writeFileSync(join(assets, "docs.css"), [tokens, shell.slice(firstComponent, button), buttonCss, shell.slice(modal)].join("\n"));
  for (const name of readdirSync(from)) {
    if (!name.endsWith(".woff2")) continue;
    cpSync(join(from, name), join(assets, name));
  }
  cpSync(resolve(kit, "vendor/vp-icons.css"), join(stat, "vp-icons.css"));
}

function writeBlockSources() {
  const blocks = resolve(kit, "../docs/blocks");
  // Keep live previews on the workspace build. Copyable code comes from the
  // published CLI templates. Update the alias when the advertised release ships.
  const released = resolve(kit, "node_modules/blessing-ui-release/dist/blocks");
  const out = join(stat, "block-src");
  mkdirSync(out, { recursive: true });
  for (const name of readdirSync(blocks)) {
    if (!statSync(join(blocks, name)).isDirectory()) continue;
    const dir = join(released, name);
    const files = {};
    collectBlockFiles(dir, dir, files);
    if (!files["index.svelte"]) throw new Error("Missing released block entry for " + name);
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
