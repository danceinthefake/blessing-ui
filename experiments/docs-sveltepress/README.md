# SveltePress on the same four pages

SveltePress delivered the smallest payload among the builds with a docs sidebar and working search. The full SvelteKit site came closest to the current VitePress layout. Keep both results in context. SveltePress and the minimal SvelteKit pilot cover five pages each. The full SvelteKit site reuses VitePress output and styles. Optimized Starlight uses older content.

## What changed

The SveltePress pilot renders the same demos and API tables as the [minimal SvelteKit pilot](../docs-svelte/). It adds the default theme, sidebar, language menu, dark mode and Pagefind. Markdown Preview is the fifth page used for interaction tests. The four benchmark routes also exist in the archived Starlight build.

Pagefind originally returned paths ending in `.html` that SvelteKit could not navigate to. The [layout](src/routes/+layout.js) now prerenders directory URLs. A search for Markdown opens `/components/markdown/`. The [browser test](check.mjs) edits the demo on that page to confirm navigation and hydration.

## Reproduce

Follow the [phase 5 steps](../README.md) for the current VitePress build on port 4295 and minimal SvelteKit build on 4296. Start [optimized Starlight](../starlight/README.md) on 4298. Build the full SvelteKit site after VitePress and run its preview in a separate terminal.

```sh
cd apps/docs-kit
pnpm install --frozen-lockfile
pnpm run build
pnpm run preview
```

From the repository root in another terminal, start the SveltePress pilot using its own workspace and lockfile.

```sh
cd experiments/docs-sveltepress
pnpm install --frozen-lockfile
pnpm run build
pnpm run preview
```

The preview script serves `build/` on port 4299, including the search assets generated after the SvelteKit build. From the repository root run the checks with the five previews available.

```sh
node experiments/docs-sveltepress/check.mjs
node apps/docs-kit/check.mjs
node experiments/measure.mjs --sveltepress
```

Open `experiments/report/sveltepress/index.html` for screenshots and `experiments/report/sveltepress/results.json` for every sample.

## Results

Each cell sums rounded decoded HTML, external JavaScript and external CSS in KiB for one fresh 390 × 900 Chromium load in light mode. The measurement includes same-origin scripts and styles through network idle. It excludes images, fonts, third-party requests and search assets fetched on demand. These numbers measure page weight. They do not predict load time.

| Page        | VitePress | Optimized Starlight | SvelteKit pilot | SveltePress | Full SvelteKit |
| ----------- | --------: | ------------------: | --------------: | ----------: | -------------: |
| Button      |     2,979 |                 418 |             158 |         363 |          1,224 |
| Markdown    |     3,344 |                 464 |             217 |         427 |          1,277 |
| Conventions |     2,740 |                 413 |             144 |         373 |          1,075 |
| Konvensi    |     2,740 |                 412 |             146 |         367 |          1,076 |

SveltePress loaded 86–88% fewer bytes than VitePress and 8–13% fewer than optimized Starlight. It loaded 2.0–2.6 times the minimal SvelteKit pilot’s total. The full SvelteKit preview used the build available for commit `e4e5c230`. Its external CSS alone was 820–826 KiB per page.

All 80 Chromium loads across two viewport widths and two themes completed with no observed page errors or horizontal overflow. All five builds included Button and Markdown controls in the initial HTML and set the Indonesian document language on Konvensi. SveltePress passed locale switching, search navigation, live editing, source disclosure and Markdown Preview editing in Chromium, Firefox and WebKit.

With a pixelmatch threshold of 0.1, the SveltePress default theme differed from VitePress by 10.98–28.46% of first-viewport pixels in light mode and 28.63–49.97% in dark mode. The full SvelteKit site differed by 0–0.01% in the same sample.

## Decision

For visual continuity, prioritize reducing global CSS in the full SvelteKit build. For a standalone docs framework, test SveltePress with a full catalog and the current theme before projecting its measured savings to production.
