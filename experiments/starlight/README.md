# Can we keep Starlight and remove the repeated CSS?

The archived site embedded about 595 KiB of component styles in each sampled page, even on the two prose guides. The shared theme controls and overlay hosts imported the package root, which re-exports the component catalog. Changing only those imports and two sample demos left most component pages with the same problem.

## Experiment

[Build a temporary copy](build.sh) of `53aa7fac` with its own lockfile. The [preparation script](prepare.mjs) uses component and rune entry points for compiled demos, the shared controls and overlay hosts. It imports a few helpers from the monorepo core package. Code disclosures still use the original source. The substitutions are specific to this revision.

Button and Markdown use `client:load` so their initial HTML includes the demos. Other demos keep the archived rendering strategy. Route middleware sets both document and main content languages for existing Indonesian paths. This avoids generating untranslated fallback pages. Translating the interface and configuring locale navigation remain separate tasks.

## Reproduction

Start the [original Starlight, current VitePress and SvelteKit builds](../README.md#reproduce-the-comparison) on ports 4297, 4295 and 4296. Keep the original archive path. Run from the repository root with the same Node and pnpm versions available in temporary directories.

```sh
bash experiments/starlight/build.sh
```

The script prints the candidate directory and starts port 4298. Set `archive` and `candidate` to the respective temporary directories in the terminal running the checks.

```sh
node experiments/starlight/check.mjs "$archive/apps/docs/dist" "$candidate/apps/docs/dist"
node experiments/measure.mjs --starlight
```

The [checks](check.mjs) compare HTML paths and language attributes, sum HTML bytes and gzip each HTML file separately at level 6. They also exercise two demos without JavaScript, live editing, theme persistence and the accordion in Chromium, Firefox and WebKit.

Open `experiments/report/starlight/index.html` for the first viewport of each build. The comparison uses archived Starlight as its reference. The original three-way report stays in its own directory.

## Results

All 588 HTML paths were preserved. Total HTML fell from 415.9 MB to 63.0 MB (84.8%). Summing files individually compressed with gzip gave 57.8 MB and 10.2 MB (82.4% smaller). The number of pages exceeding 100 KiB of inline CSS went from 586 to zero. These totals exclude external assets. All 22 Indonesian pages had `lang="id"` on both the document and main content. The browser checks included opening the palette editor in both languages.

| Page        | Current VitePress | Archived Starlight | Optimized Starlight | SvelteKit pilot |
| ----------- | ----------------: | -----------------: | ------------------: | --------------: |
| Button      |             2,979 |              1,013 |                 418 |             158 |
| Markdown    |             3,343 |              1,059 |                 464 |             217 |
| Conventions |             2,739 |              1,017 |                 413 |             144 |
| Konvensi    |             2,740 |              1,016 |                 412 |             146 |

These are sums of the rounded decoded HTML, external JS and external CSS measurements in KiB from the 390 × 900 light-mode Chromium run. Inline styles are already included in HTML. They fell from 595–596 KiB to 3–9 KiB. External JS stayed the same on the four routes. This isolates a stylesheet problem in the archived implementation. The two Starlight builds share a revision, while VitePress has newer content and components.

The SvelteKit pilot loaded 53–65% fewer decoded bytes than optimized Starlight. Its guides linked only the shared stylesheet (13 KiB). Button and Markdown added route-specific styles for totals of 31 and 33 KiB. The pilot already avoids the repeated catalog CSS. Both builds included the sampled demo controls in HTML and marked Konvensi as Indonesian.

The pilot covers five pages and omits search, full navigation and persistent theme controls. Measure those features with the same content before projecting its size advantage across the catalog.

All 64 Chromium loads completed without observed page errors or horizontal overflow. All 16 candidate screenshots were byte-for-byte identical to archived Starlight. These cover the four routes in light and dark mode at 390 and 1280 pixels wide. The archived layout still differs from current VitePress. Cross-browser checks passed in Chromium, Firefox and WebKit.

## Decision

Keep the production site while testing current content in Starlight and adding equivalent navigation, search and theme controls to SvelteKit. The next migration risk is preserving the layout, authored guide text and navigation. The archived generator builds component pages from metadata, which misses current editorial content. Compare current Markdown on the same four routes with the production visual checks before extending prerendering to other demos. Apply the same import analysis to VitePress, including its global stylesheet, to separate framework effects from package loading choices.
