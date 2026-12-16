# Phase 5 · VitePress, Starlight and SvelteKit

Keep VitePress in production while testing whether the current site can load less JavaScript and CSS. The archived Starlight site is the strongest full-site alternative to investigate. The SvelteKit pilot demonstrates that the live examples can render in static HTML with a much smaller page budget. It still needs the full docs experience before we can estimate migration savings. A five-page SveltePress build is smaller than the optimized Starlight pages and larger than the SvelteKit pilot.

## What we compared

The Svelte migration included Starlight. Commit `4886dcfa` restored VitePress with Svelte islands. This experiment compares that current site against the last Starlight version (`53aa7fac`, 588 pages) and a [five-page SvelteKit pilot](docs-svelte/). The archived site has older content and library code. Markdown Preview came later, so only the SvelteKit checks include it.

The [pilot converter](docs-svelte/prepare.mjs) reads current Markdown, turns demo wrappers into Svelte components and source disclosures, and renders API metadata in a simplified table. It preserves explicit heading IDs for Indonesian. The static build uses mdsvex, shared tokens and the built Svelte package. It omits search, the catalog, full navigation, persistent theme controls, redirects and block frames. Links outside the five routes are incomplete.

## Reproduce the comparison

Run each preview in a separate terminal from the repository root. Build the current site first to generate package files and API metadata. For the focused visual tests see [phase 4](visual/README.md).

```sh
pnpm install --frozen-lockfile
pnpm docs:build
pnpm --filter docs exec vitepress preview --port 4295
```

Extract the historical sources into a temporary directory. Keep the same Node and pnpm versions available outside the repository.

```sh
archive=$(mktemp -d)
git archive 53aa7fac apps/docs packages/core packages/svelte package.json pnpm-lock.yaml pnpm-workspace.yaml | tar -x -C "$archive"
cd "$archive"
export ASTRO_TELEMETRY_DISABLED=1
pnpm install --frozen-lockfile
pnpm --filter blessing-ui build:fast
pnpm --filter docs meta
pnpm --filter docs blocks
pnpm --filter docs build
pnpm --filter docs exec astro preview --port 4297
```

Install the pilot separately so the production workspace keeps its existing dependency graph.

```sh
cd experiments/docs-svelte
pnpm --ignore-workspace install --frozen-lockfile
pnpm --ignore-workspace run build
pnpm --ignore-workspace run preview
```

With all three previews running and Playwright browsers installed, run the checks from the repository root.

```sh
node experiments/docs-svelte/check.mjs
node experiments/measure.mjs
```

Open `experiments/report/index.html` for side-by-side screenshots and `experiments/report/results.json` for the measurements. Both are generated locally.

## Results

Each cell gives **HTML / JS / CSS** in decoded KiB for one 390 × 900 light-mode Chromium load with a fresh cache. HTML includes inline styles and scripts. External sizes count same-origin .js and .css requests through network idle. Images, fonts and third-party requests are excluded. These numbers describe the three builds and cannot isolate framework costs or predict load times.

| Page        |         VitePress |       Starlight |     SvelteKit |
| ----------- | ----------------: | --------------: | ------------: |
| Button      | 236 / 1,935 / 808 | 705 / 193 / 115 | 13 / 114 / 31 |
| Markdown    | 229 / 2,306 / 808 | 700 / 244 / 115 | 14 / 170 / 33 |
| Conventions |  96 / 1,835 / 808 | 715 / 187 / 115 | 15 / 116 / 13 |
| Konvensi    |  96 / 1,836 / 808 | 714 / 187 / 115 | 16 / 117 / 13 |

Starlight used about 63–68% fewer combined bytes across these pages, even with its larger HTML. The SvelteKit pilot had the smallest payload on every route.

Across 48 Chromium loads at 390 and 1280 pixels wide in light and dark modes, all three rendered the expected headings and controls. Live Markdown edits worked in every tested variant. We observed no page exceptions or horizontal overflow. Two differences matter for migration.

- VitePress and SvelteKit included the Button and Markdown controls in the initial HTML and marked Konvensi as Indonesian. The archived Starlight build mounted both demos in the browser and marked Konvensi as English.
- Compared with VitePress, 8.21–50.20% of first-viewport pixels changed in Starlight and 10.06–52.66% in SvelteKit. Pixelmatch used a 0.1 threshold. This includes intentional layout and content differences. Run the [full parity checks](../e2e/parity.mjs) before a switch.

The separate SvelteKit checks passed in Chromium, Firefox and WebKit. They exercised source disclosure, client navigation, Markdown Preview editing, chapter rendering and language switching.

## Next decision

Measure page-specific CSS and deferred scripts in VitePress first. All four pages loaded 808 KiB of external CSS. Then compare Starlight with current content, server-rendered demos and corrected languages. Include full navigation, search and theme persistence in SvelteKit before using its size to justify a migration.

The [Starlight follow-up](starlight/README.md) measures how direct imports affect the full archived site and tests prerendering on Button and Markdown.

The [SveltePress pilot](docs-sveltepress/README.md) adds a sidebar, a locale menu, a theme control, and search on the same four routes. Its light-mode totals are 363, 427, 373, and 366 KiB. Search finds the Markdown page and does not navigate to it.
