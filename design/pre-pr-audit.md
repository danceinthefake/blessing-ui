# Pre-PR audit · From the experiments to a usable package

**The local fixes pass the release-copy, CSS budget and chart checks.** Confirm the full Chromium run on the latest commit before merging. Keep the public copy buttons on the published package until the next release is available.

The review starts at `origin/main` `56a7f230` (0.16.0) and ends at `fix/ux-audit-findings` `6ca51821` plus the local audit fixes below. Before those fixes the branch was 72 commits ahead, zero behind, with 768 changed files. Review it as a library, documentation and design change. The [implementation handover](implementation-handover.md) describes the next PR.

## Before merge

- **Copying a block.** The code panel and clipboard use the same files from the pinned `blessing-ui-release` dependency in [docs-kit](../apps/docs-kit/package.json). The preview still runs the workspace components. All 148 Svelte and TypeScript files across 48 blocks matched the output of the 0.16.0 CLI. A separate Vite project built those entries with the registry package. Svelte reported zero errors and three warnings about deprecated class directives. On release, update the alias and docs-kit lockfile together and repeat the comparison.
- **Installing a single Button.** The packed consumer measured 4,460 bytes of gzipped CSS for Button and 89,932 bytes for the catalog. The limits remain 4,500 and 90,000. Button keeps all four Expression cues and its loading indicator. Components load list, chart and voice animations as needed. For custom use of these helpers, import `blessing-ui/tokens.css` directly.
- **Reading a control chart.** The first Chromium run found a scroll region without keyboard access in both themes. A visually hidden table still expanded the preview. Its wrapper now clips the table. The [browser check](../e2e/docs.mjs) verifies that all 15 rows remain available by role and the preview has no vertical overflow. Axe passed on the chart in both themes.

## Original findings and reproduction

These measurements describe the branch before the fixes above.

### 1. Match the public examples to the installable package

Every one of the 48 JSON files in the built `block-src` directory contains an import of `provideExpression`. The [docs build](../apps/docs-kit/scripts/sync.mjs) copies the development sources. The [main workflow](../.github/workflows/ci.yml) deploys the site on a successful push to main. Installing the npm package is a separate step for a visitor.

**Observed failure.** In a temporary project outside the workspace, the built Article example failed with `MISSING_EXPORT` for `provideExpression` against the registry tarball for `blessing-ui@0.16.0`. The same source bundled with the packed branch package. The export is common to all 48 blocks. Only Article was built separately against both packages.

**Close this finding** by keeping public copy and download sources compatible with the advertised release, or coordinating deployment so the matching package is available first. For the first option, keep development previews separate from published source. A warning alone leaves copied code broken.

1. Build the docs. Extract the file map from `apps/docs/dist/block-src/article.json` into a clean Svelte 5 project without workspace aliases. Import `index.svelte` from the app.
2. Install the exact package version advertised on the install page. Type-check and build, then repeat with the release candidate. Verify the same path through the block CLI.
3. Automate a comparison of the imports in all 48 source bundles against the package available to visitors. Keep the clean consumer test so workspace resolution cannot hide a mismatch.

### 2. Bring the packed CSS within budget

The [consumer check](../e2e/consumer-svelte/check.mjs) packs the package, installs it outside workspace resolution and builds two Vite entries. Both builds completed twice. The guard stops at the first failing threshold, before the per-component size report runs.

| Gzipped asset | Measured bytes | Limit | Result |
| --- | ---: | ---: | --- |
| Button CSS | 5,112 | 4,500 | 612 over |
| Full catalog CSS | 90,620 | 90,000 | 620 over |
| Button JS | 1,902 | 3,500 | Within budget |
| Full catalog JS | 404,824 | 430,000 | Within budget |

Start with the [shared frame rules](../packages/core/src/styles/component-expressions.css) and [global cue rules](../packages/core/tokens.css). The Button entry brings in frame rules for panels and passages. It also needs its own feedback and the shared keyframes. A diagnostic build omitting the shared frame file alone still exceeded the single-component limit. Removing functionality to hit the number would lose part of the design.

**Close this finding** by reducing unused and repeated CSS, preserving all four Expressions, disabled and loading states, visible focus and reduced motion. Run both builds again with the existing limits. Check the regenerated per-component sizes before publishing. Any proposed budget change needs its own trade-off and measurements.

## What changed during the audit

- **A press that began too soon.** Press the label of a disabled native button, enable the button, then release. The action fired because the delegated pointer handler missed the start. [BlessButton](../packages/svelte/src/components/BlessButton.svelte) now records it in capture and forwards the caller’s handlers. The [regression test](../packages/svelte/src/components/primitives.test.ts) failed before the fix and passed afterward. A fresh press works.
- **A target that disappeared under the pointer.** The frozen docs stylesheet lacked the current target and field-edge tokens. The first homepage action was about 19 px tall and the small Button demo was 17 px. In the Status block, blurring an invalid email moved Subscribe below the pointer between press and release. The [docs asset step](../apps/docs-kit/scripts/sync.mjs) now replaces the old token prefix with the library source. It checks the boundary when updating the vendor snapshot. The [browser check](../e2e/docs.mjs) now measures both targets.
- **Repository checks.** Formatted the shared homepage island, removed an obsolete lint suppression, regenerated the API metadata and updated the [unreleased notes](../CHANGELOG.md). Review the mechanical changes separately from the behavior changes.

## Before documenting the new API as released

- The [metadata extractor](../apps/docs/scripts/meta.ts) reads declared members and misses inherited `BlessExpressionOptions`. Neither `expression` nor `expressionMotion` appears as a prop in any of the 446 generated entries. Document the shared options and inheritance once, link them from component pages and test coverage. Update the [English](../apps/docs/design/brand.md) and [Indonesian](../apps/docs/id/design/brand.md) availability statements when the package ships. They describe 0.16.0 correctly.
- The [catalog](../apps/docs/.vitepress/components.ts) lists 445 distinct names. The package exports 446. `BlessExcerpt` was already missing from the catalog at the release baseline. Give it a real destination and verify the home count, catalog and social card together before regenerating the artwork.
- The public diff includes one changed PNG, the social card, and three SVG studies. The SVGs use local shapes and references. A targeted history and path check found no private research archive, raw scans or obvious credentials. This check cannot establish ownership of every asset. Keep the underlying research outside this repository.

## Verification

Run from the repository root with Node 26 and the repository’s pnpm configuration.

```sh
pnpm install --frozen-lockfile
pnpm format:check origin/main
pnpm lint
pnpm -r typecheck
pnpm -r test
pnpm build:fast
pnpm lint:package
node design/migration.mjs --remaining
pnpm docs:site
node e2e/consumer-svelte/check.mjs
```

The install, formatting, lint, type checks, 249 tests (85 core, 145 client and 19 server), package build and package lint passed. The inventory reported 415 direct, 30 forwarded and one boundary implementation, with zero remaining and 48 blocks. Wiring counts do not establish design quality.

The [docs builder](../apps/docs-kit/scripts/build-pages.mjs) compares rendered text against any existing local `apps/docs/dist`. An older build produced 61 differences. We preserved it outside the checkout. A clean build produced 585 pages and skipped comparison where prior HTML was absent. Use a clean checkout to reproduce CI. Preserve any previous output you need before rebuilding.

The [held-press study](home/check-held-press.mjs) passed 48 mouse and 48 simulated touch cases in Chromium and 48 mouse cases in Firefox. The native disabled-label regression also passed an independent browser exercise in both engines.

### What the browser proved

Before the stylesheet fix, the docs shell and 51 Chromium interaction flows passed. The reduced-motion scan reported 439 calm component pages. The 48-block run had one failure, the Status subscription. A pointer trace showed the input error shifted the button down 11.5 px between pointer down and pointer up. The original 19 px button lost the click.

After the fix, the rebuilt site matched all 578 available HTML comparisons and skipped seven pages without a baseline. Both localized installation links worked by keyboard. The homepage actions measured 36 px high and the small Button measured 32 px. All three measured 44 px with simulated touch. The docs shell, 26 scoped Playwright checks and four block checks (Status, Article, Timesheet and States) passed. Axe found zero serious or critical violations on 21 of 533 pages in both light and dark modes.

**Full CI check.** The branch reaches every page according to `node e2e/affected.mjs origin/main`. Run the [full Chromium job](../.github/workflows/ci.yml) on the final changes, including all blocks, interactions, motion and accessibility checks. The scoped rerun does not cover the full browser matrix, physical touch, screen readers or reader comprehension. The [Phase 26 measurements](revalidation.md#phase-266--what-to-build-first) describe the local previews.

To repeat the focused checks, start `pnpm docs:preview` in a second terminal after building the docs. The subshell keeps the page filter out of subsequent full runs.

```sh
node e2e/docs.mjs
E2E_ONLY=/blocks/status,/blocks/article,/blocks/timesheet,/blocks/states node e2e/blocks.mjs chromium
(
  export E2E_ONLY='/,/id/,/design/,/id/design/,/design/story,/id/design/story,/design/brand,/id/design/brand,/guide/install,/id/guide/install,/components/button,/components/badge,/components/alert,/components/approval-flow,/components/input,/components/empty,/blocks/states,/blocks/article,/blocks/timesheet,/blocks/status,/blocks/site'
  pnpm exec playwright test --project=chromium && node e2e/axe.mjs
)
```

## Draft PR description

**Proposed title** · Introduce Expression support across Blessing UI and document the design decisions

### What changed and why

A writer can save a private draft while a reply fails. A worker can submit a correction while approval is still pending. Both need to know what happened and what they can safely do next. This branch brings the design rules, four Expressions, shared controls and copyable blocks together. The homepage alternatives remain available as studies. Bilingual Story panels integration follows separately.

### Design review

- **Told like a Story.** Keep the original work visible through the choice, the result and an interruption. Retry a failed delivery alone. Check an uncertain receipt before sending again.
- **For Everyone.** Belonging and voice gives the writer control of what leaves the draft. In payroll, the same principle keeps the worker’s explanation with the correction and the reviewer’s decision distinct.
- **Lead and support.** Manuscript leads comparison because the changed word or hours matter. Threshold names the choice and Exchange identifies the reviewer. At submission Threshold leads because the person commits. Manuscript keeps the subject in view and Exchange names the expected receipt. On interruption Exchange leads because the person needs the outcome. Manuscript preserves the record and Threshold offers a safe recovery.
- **Review scope.** Compare Continuity, Composition, Dialogue and Narration with the same task and animation disabled. Keep the [open visual decisions](README.md#decisions-and-alternatives) and [reader tasks](participant.md#phase-26--try-the-revised-previews) visible to reviewers.

### Verification for reviewers

Use the measurements and remaining checks above. Start with the packed consumer and a copied block. Then review [component coverage](migration.md), [Phase 26 evidence](revalidation.md) and the [first implementation](implementation-handover.md). Mark the [PR checklist](../.github/pull_request_template.md) only where the evidence supports it.
