# SveltePress on the same four pages

This pilot builds five current pages with SveltePress. The pages are Conventions, Button, Markdown, Markdown Preview, and the Indonesian conventions guide. SveltePress adds a sidebar, a locale menu, a dark mode control, and Pagefind search. The production site stays on VitePress.

## Reproduce

Build the current site first. Start the VitePress preview on port 4295, the SvelteKit preview on port 4296, and the optimized Starlight preview on port 4298. The [phase 5 steps](../README.md) and the [Starlight follow-up](../starlight/README.md) describe those builds.

Install and build this pilot outside the production workspace.

```sh
cd experiments/docs-sveltepress
pnpm --ignore-workspace install --frozen-lockfile
pnpm --ignore-workspace run build
pnpm --ignore-workspace run preview
```

The preview script serves `build/` on port 4299, including `/pagefind/pagefind.js`. `vite preview` returns 404 for that file because Pagefind is written after the SvelteKit asset list.

From the repository root, run the checks and the measurement.

```sh
node experiments/docs-sveltepress/check.mjs
node experiments/measure.mjs --sveltepress
```

The check exits with status 1 while search navigation fails. Open `experiments/report/sveltepress/index.html` for the screenshots. Open `experiments/report/sveltepress/results.json` for every sample.

## Results

Each total is decoded HTML plus external JS plus external CSS, in KiB. The sample is one 390 by 900 light-mode Chromium load with a fresh cache. Inline styles are already inside the HTML number. Images, fonts, and third-party requests are excluded.

| Page        | VitePress | Optimized Starlight | SvelteKit | SveltePress |
| ----------- | --------: | ------------------: | --------: | ----------: |
| Button      |     2,979 |                 418 |       158 |         363 |
| Markdown    |     3,343 |                 464 |       217 |         427 |
| Conventions |     2,739 |                 413 |       144 |         373 |
| Konvensi    |     2,740 |                 412 |       146 |         366 |

SveltePress is 86 to 88 percent smaller than VitePress on these pages. It is 8 to 13 percent smaller than optimized Starlight. It is 2.0 to 2.6 times the SvelteKit total.

SveltePress HTML was 25 to 39 KiB. External JS was 209 to 268 KiB. External CSS was 111 to 130 KiB. Inline CSS was 0 KiB on all four pages.

All 16 SveltePress loads showed the expected heading. None reported a page error or horizontal overflow. The Button and Markdown controls were in the first HTML response. The Konvensi document language was Indonesian. The main element had no language. Dark mode changed the body background on every dark load.

Changed pixels versus VitePress were 18.14 to 28.46 percent in light mode. Dark mode changes were 28.63 to 49.97 percent. Pixelmatch used a 0.1 threshold. The layout is the SveltePress default theme.

Chromium, Firefox, and WebKit passed the locale switch, the Button source disclosure, and Markdown Preview editing. Search listed `/components/markdown.html`. The click stayed on the current page in all three browsers. SveltePress sends that `.html` URL to the SvelteKit router, and the router rejects it.

## Decision

Keep VitePress in production. SveltePress supplies the docs chrome that the SvelteKit pilot omits. These pages are smaller than optimized Starlight. Search does not navigate. The layout differs from the current docs. If result URLs navigate and the visual checks pass, build the full catalog in SveltePress.
