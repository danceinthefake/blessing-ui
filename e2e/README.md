# e2e

Build the docs site and start a preview first: `pnpm docs:build && pnpm docs:preview`. The preview serves `apps/docs/dist` on port 4173. The files in that folder come from the SvelteKit docs build. Then run these scripts.

- `node e2e/docs.mjs` checks navigation, saved preferences and live examples. At phone width it opens a Guide sample, follows a Design link by keyboard and finds Timesheet. It retries a failed source request and checks manual selection for commands, code, individual files and complete blocks. The [copy checks](copy.mjs) hold clipboard replies until after a change and verify the text passed to the native copy event in both editions.
- `node e2e/sweep.mjs [chromium,firefox,webkit]` opens every page in each browser and operates the first demo button. It fails on page errors and console errors. Hydration mismatches show up here.
- `node e2e/motion.mjs` sets `prefers-reduced-motion: reduce` and removes the blanket reset of the docs theme. No component demo can keep a CSS animation running, except the slowed turn of the spinners.
- `node e2e/axe.mjs` checks the main content of the home, Guide, Design, Blocks and component index pages, plus component demos and block previews. It fails on serious and critical violations in either light or dark mode, including color contrast.
- `node e2e/interact.mjs [chromium|firefox|webkit]` operates keyboard and pointer flows on DataTable, Command, Combobox, DropdownMenu (submenu), Calendar, Layout (phone viewport), and Tour.
- `node e2e/blocks.mjs [chromium|firefox|webkit]` opens every block on desktop and phone, light and dark. It fails on page errors, console errors, and a page that scrolls sideways. In Chromium it also runs axe with the rules of `axe.mjs`. Then it operates the main flow of each block that has a data layer, for example a transfer with a PIN in Bank and a quiz in Course.
- `node e2e/consumer-svelte/check.mjs` packs `blessing-ui`, installs it into a Svelte app, and type-checks it. It also measures the gzip size. When the size is over the limit, the script fails.
- `pnpm e2e:changed [ref] [--build]` runs Chromium sweep, axe, interact, and blocks only on the pages reached by changes since `ref` (default `HEAD`). It starts the docs static server on port 4173 when one is not already running.

`pnpm e2e` runs sweep, axe, motion, interact, and blocks on Chromium, Firefox, and WebKit. WebKit needs the system libraries of Playwright. CI runs these checks in separate jobs. The visual job does not fail the run.

## Downloaded reading list

Download a ZIP from **Customize → Build a Svelte app** on the Excerpt page. Extract it and run `pnpm install` and `pnpm dev` in the reading-list folder. From this repository, run `node e2e/reading-list.mjs http://localhost:5173` with the address printed by Vite. Repeat with **Sesuaikan → Buat aplikasi Svelte** in Indonesian.

The check taps the same point twice at seven widths, including the widths where the longer label once pushed the action onto another row. The docs suite uses the same check for all three Button sizes.

## Page sweep

Playwright Test opens each page in an isolated browser context. Each browser has two CI jobs. Each job runs half of the pages with two workers. The interaction and block checks run separately, once per supported browser.

Run one shard locally with `pnpm exec playwright test --project=firefox --shard=1/2`. Playwright starts the built docs on port 4173 if necessary. Set `E2E_BASE_URL` to use another server. To check a single page, run `E2E_ONLY=/components/button pnpm exec playwright test`.

If a test fails, Playwright records the retry. A passing retry still flags the run as flaky and fails CI. Download the trace artifact for the failed job and run `pnpm exec playwright show-trace path/to/trace.zip`.

## Visual diff

Command: `node e2e/visual.mjs <baseUrl> <headUrl> [outDir]`.

The script renders every component demo (light and dark) on two builds of the docs with the same browser. It lists the demos that look different, with a base picture, a head picture, and a diff picture.

The repository keeps no baseline images, because fonts differ from machine to machine. To run the script on your machine, do these steps:

1. Create a second worktree, for example `git worktree add ../base HEAD~1`.
2. Build the docs in that worktree.
3. Run `node e2e/serve-dist.mjs` for each build on its own port.
4. Run the script with the two URLs.

If a demo renders differently each time, the script lists it as unstable. The script does not compare it.

CI runs the script against the previous commit and publishes a report as the `visual-diff` artifact. The report never fails the run. To make a change fail the run, add `--fail-on-change`.

## Compare with 0.14

Run `node e2e/parity.mjs http://localhost:4174 http://localhost:4173 parity-out` with the 0.14 preview on port 4174. The second URL serves the candidate. Use the same base path for both builds.

The report covers both languages, all component pages, blocks, and standalone examples. It compares full pages at 1280 and 390 pixels in light and dark mode. It compares each demo separately so a change in the text above it does not count as a demo change.

Read `report.json` and inspect the saved image pairs. Set `PARITY_IMAGES=all` to save all changed pages. Use `E2E_ONLY=/,/components/button,/blocks/release` for a focused run. Load errors fail the command. Add `--fail-on-change` to fail on any visual change, including text and timestamps.

For long comparisons, use `--resume` with the same builds and report directory to skip completed comparisons and retry failures. Set `VISUAL_WORKERS=1` to limit the browser to a single pair of tabs.
