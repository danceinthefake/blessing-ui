import { writeReadingList } from "./reading-list.mjs";
import { writeExamples } from "./localize.mjs";
import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { catalogEntries } from "./prove-pages.mjs";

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
writeBlockSources();
writeReadingList(kit, stat);
writeExamples();
console.log("pages", pages.length);

function writeStableStyle() {
  const from = resolve(kit, "vendor/assets");
  const assets = join(stat, "assets");
  mkdirSync(assets, { recursive: true });
  // The shell predates the current components. Keep its fonts and page rules.
  // Each island supplies its own styles, including the first server paint.
  const shell = readFileSync(join(from, "docs.css"), "utf8");
  const fonts = shell.indexOf("@font-face");
  if (fonts < 0 || !shell.slice(0, fonts).includes(".bless-clock__meta{") || shell.indexOf(".vp-doc") < fonts) {
    throw new Error("Check the component boundary in the docs stylesheet");
  }
  const tokens = readFileSync(resolve(kit, "../../packages/core/tokens.css"), "utf8");
  const search = readFileSync(join(kit, "search.css"), "utf8");
  // Keep native palette markers and the spacing inside cart items and source links.
  const reset = ":is(p,ul,ol,li,details,summary):not(";
  const page = shell
    .slice(fonts)
    .replace(reset, reset + ".bless-palette summary,.bless-cart__line,.bless-sources__item,")
    .replace(
      "a:not(.bless-markdown *,.bless-button)",
      "a:not(.bless-markdown *,.bless-button,.bless-inline-link,.bless-reference,.bless-destination *)",
    );
  // Let the A–Z bar stick to the viewport. A scrolling preview hides the first names.
  const index = ".demo:has(.bless-az),.demo__preview:has(.bless-az){overflow:clip}";
  // The preview link reset must not remove the cue on the current page.
  const current =
    ".vp-doc .demo__preview a.bless-sidebar-nav__link--active{color:var(--bless-color-accent-text);text-decoration-line:underline}" +
    "@media (forced-colors:active){.vp-doc .demo__preview a.bless-navmenu__trigger--active{text-decoration-line:underline}}";
  writeFileSync(join(assets, "docs.css"), [tokens, page, index, current, search].join("\n"));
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
