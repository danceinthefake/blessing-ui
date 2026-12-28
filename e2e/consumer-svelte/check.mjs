import { execSync } from "node:child_process";
import { readdirSync, readFileSync, rmSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { resolve } from "node:path";

const sveltePkg = resolve(import.meta.dirname, "../../packages/svelte");
const here = import.meta.dirname;
const sh = (cmd, cwd = here) => execSync(cmd, { cwd, stdio: "inherit" });

rmSync(resolve(here, "node_modules"), { recursive: true, force: true });
rmSync(resolve(here, "dist"), { recursive: true, force: true });
for (const f of readdirSync(here)) if (f.endsWith(".tgz")) rmSync(resolve(here, f));

sh(`pnpm pack --pack-destination "${here}"`, sveltePkg);
const tgz = readdirSync(here).find((f) => f.endsWith(".tgz"));
if (!tgz) throw new Error("Failed to pack blessing-ui tarball");

sh("pnpm install --ignore-workspace --no-lockfile");
const target = resolve(here, "node_modules/blessing-ui");
rmSync(target, { recursive: true, force: true });
sh(
  `mkdir -p node_modules/blessing-ui && tar xzf "${tgz}" -C node_modules/blessing-ui --strip-components=1`,
);

sh("pnpm exec svelte-check --tsconfig ./tsconfig.json");
sh("ENTRY=one pnpm exec vite build");
sh("ENTRY=all pnpm exec vite build");

const gz = (f) => gzipSync(readFileSync(resolve(here, "dist", f))).length;
const cssOf = (dir) => {
  const a = resolve(here, "dist", dir, "assets");
  return readdirSync(a)
    .filter((f) => f.endsWith(".css"))
    .reduce((n, f) => n + gz(`${dir}/assets/${f}`), 0);
};

const one = gz("one/one.js");
const all = gz("all/all.js");
const oneCss = cssOf("one");
const allCss = cssOf("all");
console.log(
  `\nSvelte BlessButton only: ${one} B gz JS + ${oneCss} B gz CSS · all shipped: ${all} B gz JS + ${allCss} B gz CSS`,
);

const oneCssText = cssText("one");
const allCssText = cssText("all");
const tokens = readFileSync(resolve(target, "dist/tokens.css"), "utf8");
for (const name of ["follow", "frame", "answer", "read", "spin"]) {
  if (!oneCssText.includes(`@keyframes bless-${name}`)) throw new Error(`Button lost bless-${name}`);
}
for (const marker of [".bless-stagger", "@keyframes bless-voice", "@keyframes bless-draw", "@keyframes bless-grow"]) {
  if (oneCssText.includes(marker) || !allCssText.includes(marker) || !tokens.includes(marker)) {
    throw new Error(`Expected ${marker} in the catalog and public tokens only`);
  }
}

if (!oneCssText.includes("--bless-color-accent:")) {
  console.error("✗ single-component build lost tokens.css");
  process.exit(1);
}
if (oneCssText.includes(".bless-theme-toggle") || oneCssText.includes(".bless-datatable")) {
  console.error("✗ single-component build pulled unrelated component CSS");
  process.exit(1);
}

const LIMIT_CSS_ONE = 4500;
if (oneCss > LIMIT_CSS_ONE) {
  console.error(`✗ single-component CSS is ${oneCss} B gz (> ${LIMIT_CSS_ONE})`);
  process.exit(1);
}
const LIMIT_ONE = 3500;
if (one > LIMIT_ONE) {
  console.error(`✗ single-component JS is ${one} B gz (> ${LIMIT_ONE})`);
  process.exit(1);
}
// Full catalog measured 390254 B gz JS after the 446-component port. Keep 10% headroom.
const LIMIT_ALL_JS = 430_000;
const LIMIT_ALL_CSS = 90_000;
if (all > LIMIT_ALL_JS || allCss > LIMIT_ALL_CSS) {
  console.error(`✗ full-catalog budget exceeded: ${all} B JS / ${allCss} B CSS`);
  process.exit(1);
}

// the size of each component alone, for the Bundle size page
sh("node sizes.mjs");

rmSync(resolve(here, tgz));
console.log("✓ Svelte consumer check passed");

function cssText(entry) {
  const assets = resolve(here, "dist", entry, "assets");
  return readdirSync(assets)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(resolve(assets, file), "utf8"))
    .join("");
}
