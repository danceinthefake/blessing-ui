<a id="svelte-migration-spec"></a>

# Blessing UI Svelte 5 Migration Specification

<a id="problem"></a>

## 1. Problem

Blessing UI currently ships as a single Vue 3 package in this repository. We are migrating the primary direction of Blessing UI to Svelte 5 for better runtime performance and smaller compiled bundles, while keeping the Vue library frozen and working inside a monorepo.

The repository has a large surface area that couples to Vue across components, composables, tests, documentation, blocks, CLI tooling, and end-to-end suites. The table below records the exact baseline inventory measured from this repository before migration.

| Area                                                           | Baseline count   | Vue dependency               | Target destination                                                  |
| -------------------------------------------------------------- | ---------------- | ---------------------------- | ------------------------------------------------------------------- |
| Public components (`src/components/*.vue`)                     | 442 unique files | Vue 3 SFC                    | `packages/svelte` and frozen `packages/vue`                         |
| Internal helper components (`src/components/*.vue`)            | 4 files          | Vue 3 SFC                    | `packages/svelte` and frozen `packages/vue`                         |
| Pure component helpers (`src/components/*.ts`)                 | 29 files         | None                         | `packages/core`                                                     |
| Pure composables (`src/composables/*.ts`)                      | 24 files         | None                         | `packages/core`                                                     |
| Reactive composables (`src/composables/use*.ts`)               | 17 files         | Vue reactivity               | `packages/svelte` (`.svelte.ts`)                                    |
| Shared plain stylesheets (`tokens.css`, `sr.css`, `chart.css`) | 3 files          | None                         | `packages/core`                                                     |
| Locale packs (`src/locales/id.ts`)                             | 1 file           | None                         | `packages/core`                                                     |
| Unit test files (`src/**/*.test.ts`)                           | 356 files        | Vitest and `@vue/test-utils` | Split across `packages/core`, `packages/svelte`, and `packages/vue` |
| Vue-only framework adapters (`src/nuxt.ts`, `src/resolver.ts`) | 2 files          | `@nuxt/kit` and Vue resolver | Frozen in `packages/vue`                                            |
| Documentation pages (`docs/**/*.md`)                           | 583 files        | VitePress                    | `apps/docs` (Astro Starlight)                                       |
| Documentation demos and block views (`docs/**/*.vue`)          | 534 files        | VitePress and Vue            | `apps/docs` (Svelte 5 islands)                                      |
| Block directories (`docs/blocks/*`)                            | 48 folders       | Vue and TypeScript           | `apps/docs` and shipped in `packages/svelte`                        |
| End-to-end scripts (`e2e/*`)                                   | 20 files         | Playwright against VitePress | `e2e/` against Astro Starlight and `packages/svelte`                |
| GitHub Actions workflows (`.github/workflows/*`)               | 2 files          | Node 24 and VitePress        | Node 26, monorepo CI, Astro Starlight deploy                        |

The four internal helper components are `BlessMenuList`, `BlessOrgChartNode`, `BlessQueryGroup`, and `BlessTreeItem`. Together with the 442 unique public components, they account for all 446 `.vue` files in `src/components/`.

This specification defines the complete target architecture, API rules, subsystem designs, falsifiable contracts, phased execution roadmap, and proof commands needed to execute the migration end to end.

<a id="concepts"></a>

## 2. Concepts

A **monorepo** is one git repository that manages multiple workspace packages through `pnpm-workspace.yaml`. Here, the monorepo separates framework-free assets from the active Svelte 5 library, the frozen Vue 3.5 library, and the Astro Starlight documentation site.

A **Svelte 5 rune** is a compiler primitive (`$props`, `$bindable`, `$state`, `$derived`, `$effect`) that replaces Vue reactivity and compiler macros (`defineProps`, `defineModel`, `ref`, `computed`, `watchEffect`).

A **Snippet** is a Svelte 5 typed renderable fragment (`Snippet` or `Snippet<[Args]>`) passed as a prop and rendered with `{@render ...}`. It replaces Vue default slots, named slots, and scoped slots.

A **BEM CSS contract** is a plain CSS naming rule (`bless-<component>__<part>` and `bless-<component>--<modifier>`) that styles light DOM elements using only `--bless-*` design tokens.

An **Astro island** is an interactive Svelte 5 component embedded inside a static Astro Starlight page with a hydration directive such as `client:load` or `client:visible`.

A **Hoare contract** is a falsifiable rule `{P} C {Q}` with preconditions `P`, operation `C`, postconditions `Q`, invariants `I`, and failure behavior.

<a id="css-architecture"></a>

### 2.1 CSS Strategy Analysis for Svelte 5

Blessing UI relies on light DOM and unscoped BEM CSS as a core rule in `DESIGN.md`. Two concrete patterns in the existing codebase depend on unscoped selectors. First, parent components style internal elements of child components, such as `.bless-button .bless-skew__inner` in `BlessButton` and `.bless-tabs__tab.bless-skew--none` in `BlessTabs`. Second, consumers override `.bless-*` classes directly in ordinary stylesheets without fighting higher specificity.

Svelte compiles `<style>` blocks with automatic scoping by default, appending a generated class such as `.svelte-xxxxxx`. Automatic scoping raises selector specificity from `(0, 1, 0)` to `(0, 2, 0)` and strips selectors that target child component classes unless wrapped in `:global(...)`. Unscoped BEM CSS remains valid and standard in Svelte 5 component libraries when shipped as external `.css` imports or Svelte 5 `:global { ... }` blocks.

The table below compares all three CSS delivery approaches for the Svelte 5 package.

| Strategy                                                           | Specificity         | Shared with frozen Vue                       | Cross-component selectors           | Tree-shaking and consumer override                           |
| ------------------------------------------------------------------ | ------------------- | -------------------------------------------- | ----------------------------------- | ------------------------------------------------------------ |
| External plain `.css` files in `packages/core` (Recommended)       | `(0, 1, 0)`         | Single source of truth across Vue and Svelte | Native, zero wrappers               | Per-component `.css` import, ordinary CSS overrides          |
| Svelte 5 `<style>` with `:global { ... }` block per `.svelte` file | `(0, 1, 0)`         | Duplicated from Vue                          | Native inside `:global` block       | Emitted per component, ordinary CSS overrides                |
| Default Svelte scoped `<style>` wrapped in `@layer blessing`       | Layered `(0, 2, 0)` | Duplicated from Vue                          | Needs `:global(...)` per child hook | Unlayered consumer CSS overrides cleanly, tokens always work |

External plain `.css` files in `packages/core` provide the highest leverage in a monorepo. Both `packages/svelte` and frozen `packages/vue` import the exact same component stylesheet, keeping visual parity guaranteed. Components that need `@container anchored(...)` rules keep using `adoptCss()` from `packages/core` so Vite Lightning CSS minification never fails.

<a id="mechanism"></a>

## 3. Mechanism

<a id="workspace-and-runtime"></a>

### 3.1 Runtime, Branching, and Workspace Layout

The repository standardizes on Node 26 and `pnpm` 12 across local development and CI. `mise.toml` sets `node = "26"` and `pnpm = "12"`. Every workspace `package.json` declares `"engines": { "node": ">=26" }`. Build and docs scripts run TypeScript directly on Node 26 native type-stripping without extra transpilers.

Git branches must not use a `bb/` prefix. Active migration work runs on `feat/svelte-migration`, and the frozen Vue release receives an immutable git tag `vue-v0.14-frozen` before workspace files move.

The diagram below illustrates the monorepo package dependency graph.

```mermaid
flowchart TD
  core["packages/core (@blessing-ui/core)"]
  svelte["packages/svelte (Svelte 5 library + CLI)"]
  vue["packages/vue (frozen Vue 3.5 library)"]
  docs["apps/docs (Astro Starlight + @astrojs/svelte)"]
  e2e["e2e (Playwright + consumer tarball checks)"]

  svelte --> core
  vue --> core
  docs --> svelte
  docs --> core
  e2e --> docs
  e2e --> svelte
```

The workspace tree organizes files into clear boundaries so frozen Vue code never blocks Svelte 5 evolution.

```text
blessing-ui/
  mise.toml                      # node = "26", pnpm = "12"
  pnpm-workspace.yaml            # packages/*, apps/*
  package.json                   # root workspace scripts and shared dev tools
  packages/
    core/                        # @blessing-ui/core (private workspace package, zero framework imports)
      tokens.css
      src/
        styles/                  # shared plain BEM CSS, sr.css, chart.css
        helpers/                 # 29 pure component helpers
        utils/                   # 24 pure composables
        locales/                 # id.ts and future locale packs
        index.ts
    svelte/                      # blessing-ui (primary Svelte 5 library + CLI)
      bin/blessing-ui.mjs        # Svelte block copy CLI
      scripts/postbuild.mjs      # assemble style.css and copy dist/blocks
      src/
        components/              # 446 Svelte 5 components + unit tests
        runes/                   # 17 reactive .svelte.ts modules + actions
        index.ts
        style.css
    vue/                         # @blessing-ui/vue (frozen Vue 3 library, maintenance-only)
      src/
        components/              # frozen 446 Vue SFCs
        composables/             # 17 Vue composables
        nuxt.ts
        resolver.ts
        index.ts
  apps/
    docs/                        # Astro Starlight + @astrojs/svelte
      astro.config.mjs
      scripts/
        meta.ts                  # Svelte 5 prop/snippet/method extractor
        blocks.ts                # block registry and frame page generator
        pages.ts                 # component page scaffolder
        shots.mjs                # screenshot helper
      src/
        content/docs/            # Starlight MDX guides, design docs, 442 component pages
        demos/                   # Svelte 5 live component demos
        blocks/                  # 48 Svelte 5 interactive blocks
        pages/blocks/            # chromeless *-frame preview routes
        components/              # Demo.astro, BlockDemo.astro, PropsTable.astro, ThemeBar.svelte
  e2e/
    consumer/                    # isolated Svelte 5 + Vite tarball consumer test
    sweep.mjs
    axe.mjs
    motion.mjs
    interact.mjs
    blocks.mjs
    visual.mjs
    affected.mjs
    changed.mjs
```

<a id="core-package-spec"></a>

### 3.2 Shared Core Package (`packages/core`)

`packages/core` owns every framework-independent asset so neither Vue nor Svelte duplicates domain logic, math, parsers, locales, or design tokens.

The list below records all 29 pure component helpers that move from `src/components/*.ts` to `packages/core/src/helpers/`:
`card.ts`, `cascade.ts`, `chart.ts`, `cron.ts`, `duration.ts`, `emoji.ts`, `funnel.ts`, `highlight.ts`, `icons.ts`, `json.ts`, `mask.ts`, `media.ts`, `menu.ts`, `phone.ts`, `query.ts`, `questionnaire.ts`, `radar.ts`, `radio.ts`, `relativeTime.ts`, `sankey.ts`, `schema.ts`, `select.ts`, `table.ts`, `timezone.ts`, `toggle.ts`, `tree.ts`, `waveform.ts`, plus `components.ts` (adapted for Svelte/Vue metadata) and `locales/id.ts`.

The list below records all 24 pure composables that move from `src/composables/*.ts` to `packages/core/src/utils/`:
`adoptCss.ts`, `annotate.ts`, `canvasView.ts`, `checkMatrix.ts`, `confetti.ts`, `contrast.ts`, `copyText.ts`, `cropBox.ts`, `date.ts`, `dayBlocks.ts`, `diffLines.ts`, `fileSize.ts`, `formula.ts`, `graph.ts`, `ime.ts`, `micLevel.ts`, `money.ts`, `radial.ts`, `rtl.ts`, `schedule.ts`, `shortcut.ts`, `storage.ts`, `treemap.ts`, and `useAutoScroll.ts`.

`packages/core` also owns `tokens.css` (all three moods `light`, `dark`, `golden`, all six palettes `megumi`, `utaha`, `izumi`, `michiru`, `eriri`, `tomoya`, reduced motion, and calm motion), `sr.css`, `chart.css`, and all pure unit tests (`tokens.test.ts`, `chart.test.ts`, `annotate.test.ts`, `dayBlocks.test.ts`, `formula.test.ts`, `graph.test.ts`, `money.test.ts`, `schedule.test.ts`, `storage.test.ts`, `treemap.test.ts`, `useAutoScroll.test.ts`, `locales/id.test.ts`).

`packages/core` builds clean ESM with `.d.ts` declarations via `tsc` or Vite library mode and exposes subpaths `./tokens.css`, `./styles/*`, `./locales/id`, and `.`. It has zero runtime dependencies on Vue, Svelte, or DOM-only frameworks.

<a id="svelte-package-spec"></a>

### 3.3 Svelte 5 Library Packaging and Exports (`packages/svelte`)

`packages/svelte` builds with `@sveltejs/package`, which compiles TypeScript, emits `.svelte` components, `.svelte.js` rune modules, `.d.ts` / `.svelte.d.ts` declarations, and CSS assets while preserving consumer bundler tree-shaking.

The table below defines the `package.json` export map for `packages/svelte`.

| Export subpath   | Target                                                           | Purpose                                                                  |
| ---------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `.`              | `./dist/index.js` + `./dist/index.d.ts`                          | Barrel export of all public components, runes, types, and `tokens.css`   |
| `./components/*` | `./dist/components/*.svelte` + `./dist/components/*.svelte.d.ts` | Direct single-component import with minimal CSS and JS                   |
| `./runes/*`      | `./dist/runes/*.svelte.js` + `./dist/runes/*.svelte.d.ts`        | Direct import of reactive rune helpers                                   |
| `./locales/id`   | Re-export from `@blessing-ui/core/locales/id`                    | Indonesian label pack                                                    |
| `./style.css`    | `./dist/blessing-ui.css`                                         | Combined tokens plus every component stylesheet for no-bundler consumers |
| `./tokens.css`   | `./dist/tokens.css`                                              | Design tokens only                                                       |

`package.json` marks `"sideEffects": ["**/*.css", "./dist/index.js"]` so Vite and Rollup keep `tokens.css` when importing from the root entry while tree-shaking all unused components and their stylesheets.

The optional third-party peer dependencies update for the Svelte ecosystem:

1. `svelte`: `"^5.25.0"` (required peer dependency).
2. `@tiptap/core`: `"^3"` (optional peer dependency replacing `@tiptap/vue-3` for `BlessEditor`, keeping a structural editor interface in shipped `.d.ts` so consumers without Tiptap compile cleanly).
3. `@unovis/svelte`: `"^1.8"` (optional peer dependency replacing `@unovis/vue` for `BlessChart` and the `dashboard` block).
4. `marked`: `"^18"` (optional peer dependency for `BlessMarkdown`, unchanged).
5. `uqr`: `"^0.1"` (used by `BlessQrCode`, unchanged).
6. `@nuxt/kit` and `unplugin-vue-components` (`resolver.ts`): removed from `packages/svelte` and kept frozen in `packages/vue`. SvelteKit handles routing and SSR natively without a separate integration module.

<a id="svelte-api-mapping"></a>

### 3.4 Svelte 5 Component and Rune Conventions

Every component in `packages/svelte` follows strict Svelte 5 idioms. Legacy Svelte 4 syntax (`export let`, `$:`, `createEventDispatcher`, `<slot>`, `<svelte:component>`) is forbidden in `packages/svelte`.

The table below maps every Vue 3 feature measured in `src/components/` to its Svelte 5 target.

| Vue 3 feature (file count)     | Svelte 5 implementation                                                                   | Mandatory rule                                                                                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `defineProps<T>()` (446)       | `let { prop = defaultVal, ...rest }: Props = $props()`                                    | Export `Props` interface from `<script module lang="ts">` or companion `.ts` file                                                                              |
| `defineModel<T>()` (201)       | `let { value = $bindable(defaultVal) }: Props = $props()`                                 | Name the primary bindable prop `value` (or `open` / `checked` where semantic) and pair with optional `onchange` callback when consumers prefer controlled mode |
| `defineEmits<{ ... }>()` (157) | Callback props (`onclick`, `onselect`, `onclose`, `onfinish`, `onseek`, `onend`)          | Invoke callbacks with the freshly computed value, never a stale pre-update prop                                                                                |
| `<slot>` and named slots (157) | `children?: Snippet` and named `Snippet<[Args]>` props                                    | Render with `{@render children?.()}` and fallback content `{#if tab}{@render tab(...)}{:else}...{/if}`                                                         |
| `defineExpose({ ... })` (21)   | `export function focus() { ... }` in `<script lang="ts">`                                 | Keep exported methods strictly typed without `any`                                                                                                             |
| `<component :is="as">` (35)    | `<svelte:element this={as}>` for HTML tags, `<Tag {...attrs}>` for component constructors | Handle both string tags and Svelte 5 `Component` types cleanly in `BlessSkew` and `useLink`                                                                    |
| `provide` / `inject` (10 / 8)  | `setContext(KEY, state)` and `getContext(KEY)`                                            | Store reactive objects (`$state`) in context so descendants react to updates                                                                                   |
| `<Teleport to="body">` (1)     | `use:portal` action on `BlessTour`                                                        | Append node to `document.body` on mount, remove on destroy, render nothing on server                                                                           |
| `<Transition>` (12)            | CSS animations/transitions or Svelte `transition:` guarded by `reducedMotion()`           | Zero animation duration when `prefers-reduced-motion: reduce` or `data-motion="calm"` is active                                                                |
| `useId()`                      | `$props.id()`                                                                             | Deterministic SSR and hydration IDs across server and browser                                                                                                  |
| `v-bind="$attrs"`              | `...rest` typed via `svelte/elements` (`HTMLAttributes`, `HTMLButtonAttributes`, etc.)    | Merge consumer `class` with `bless-*` classes cleanly                                                                                                          |

Four structural rules from the Vue repo carry directly into `packages/svelte` as automated tests:

1. **Block order (`svelte-order.test.ts`):** Every `.svelte` file places `<script module lang="ts">` first (when present), `<script lang="ts">` second, markup third, and `<style>` last (if used).
2. **Stale prop-copy guard (`props-copy.test.ts`):** Components must derive state with `$derived` instead of copying props into `$state(...)`. Intentional initial-value snapshots (such as the 23 documented cases in the existing `props-copy.test.ts`) require explicit sync via `$effect` or an entry in the audited allowlist.
3. **Bindable-plus-callback freshness (`bindable-callback.test.ts`):** Components that mutate a `$bindable` value and fire a completion callback (`BlessInputOTP`, `BlessPinPad`, `BlessWaveform`, `BlessSignaturePad`) must pass the new value directly into `onfinish`, `onseek`, or `onend`.
4. **No type escape hatches:** Production code in `packages/core` and `packages/svelte` must not use `: any`, `as any`, `@ts-ignore`, or `@ts-nocheck` unless justified with `// blessing-craft: allow`.

<a id="special-components"></a>

### 3.5 Special Component Migration Patterns

Certain component families use Vue-specific primitives that need explicit Svelte 5 designs before coding starts.

**Portal (`BlessTour`, 1 file):** `BlessTour` is the only component that uses `<Teleport to="body">`. In Svelte 5, create `packages/svelte/src/runes/portal.ts` exporting a tiny `portal(node: HTMLElement, target: HTMLElement | string = document.body)` action. On mount in the browser, the action moves `node` into `target`. On destroy, it detaches `node` cleanly. On SSR, `BlessTour` skips rendering the portal body until mounted so hydration never mismatches.

**Context pairs (10 `provide` and 8 `inject` files):** Convert every pair to typed Symbol context helpers in `packages/svelte/src/runes/context.ts` or colocated `.svelte.ts` modules:

1. `BlessAccordion` and `BlessAccordionItem`
2. `BlessForm` and `BlessField` (plus `useFieldId`)
3. `BlessInfiniteCanvas` (canvas transform context)
4. `BlessMenubar` and `BlessDropdownMenu`
5. `BlessRadioGroup` and `BlessRadio`
6. `BlessToggleGroup` and `BlessToggle`
7. `provideLabels` and `useLabelPack` (`useLabels.svelte.ts`)
8. `blessLinkKey` and `useLink` (`useLink.svelte.ts`)

**Transitions (12 files):** `BlessBulkActionBar`, `BlessDataTable`, `BlessKanban`, `BlessMessageScroller`, `BlessOrderList`, `BlessScrollTop`, `BlessSlideTransition`, `BlessSortable`, `BlessSplash`, `BlessSwipeDeck`, `BlessTabPanels`, and `BlessToaster` replace `<Transition>` and `<TransitionGroup>` with Svelte 5 transitions (`fly`, `fade`, `slide`, or custom height transition for `BlessSlideTransition`) or CSS keyframe classes. Every transition reads `reducedMotion()` and returns `{ duration: 0 }` when reduced or calm motion is active.

**Exposed imperative APIs (21 files):** `BlessCarousel`, `BlessConfetti`, `BlessCropper`, `BlessCsvImport`, `BlessDataTable`, `BlessForm`, `BlessInfiniteCanvas`, `BlessInfiniteScroll`, `BlessInput`, `BlessMenuList`, `BlessMessageScroller`, `BlessShortcutRecorder`, `BlessSignaturePad`, `BlessSlideItem`, `BlessSliderCaptcha`, `BlessSplash`, `BlessSwipeDeck`, `BlessTabPanels`, `BlessTimer`, `BlessUploader`, and `BlessVirtualScroller` replace `defineExpose({...})` with `export function ...` declarations so parents call `ref?.reset()` or `ref?.validate()` via `bind:this={ref}`.

<a id="reactive-composables-spec"></a>

### 3.6 Reactive Modules Specification (All 17 Vue Composables)

All 17 Vue-reactive composables convert to Svelte 5 `.svelte.ts` modules inside `packages/svelte/src/runes/`. Every module must remain SSR-safe by guarding `window`, `document`, and `matchMedia` accesses inside browser checks or `$effect`.

The table below specifies the Svelte 5 target design for all 17 reactive modules.

| Current Vue composable  | Svelte 5 module                | Svelte 5 mechanism and API contract                                                                                                                                                               |
| ----------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useTheme.ts`           | `useTheme.svelte.ts`           | Module-level `$state` for `theme`, `palette`, and `systemDark`, `$derived` `isDark`, microtask storage load after hydration, `$effect.root` syncing `data-theme` and `data-palette` onto `<html>` |
| `useToast.ts`           | `useToast.svelte.ts`           | Module-level `$state` array in `toastState`, `useToast()`, `pauseToasts()`, `resumeToasts()` with identical timer semantics                                                                       |
| `useDialog.ts`          | `useDialog.svelte.ts`          | Module-level `$state` queue in `dialogState`, `useDialog()` opening Svelte 5 `Component` entries and resolving promises on close                                                                  |
| `useLoadingBar.ts`      | `useLoadingBar.svelte.ts`      | Module-level `$state` progress/active state in `loadingBarState` and `useLoadingBar()` controls (`start`, `finish`, `fail`, `set`)                                                                |
| `useMedia.ts`           | `useMedia.svelte.ts`           | `useMedia(query)` returning a reactive `{ readonly matches: boolean }` backed by `$state` and `$effect` `matchMedia` listener, and re-exporting pure `reducedMotion` and `scrollBehavior`         |
| `useHash.ts`            | `useHash.svelte.ts`            | Reactive `{ value }` getter/setter syncing with `window.location.hash` via `$effect` `hashchange` listener                                                                                        |
| `useLabels.ts`          | `useLabels.svelte.ts`          | `blessLabelsKey`, `provideLabels(packOrGetter)` using `setContext`, `useLabelPack(name)` resolving prop > context pack > English default                                                          |
| `useLink.ts`            | `useLink.svelte.ts`            | `blessLinkKey` via `setContext`/`getContext`, where plain `<a href>` works natively with SvelteKit and custom router link components remain supported                                             |
| `useFieldId.ts`         | `useFieldId.svelte.ts`         | `provideField`, `useFieldId` (using `$props.id()`), `useFieldState`, `useLabelFor`, and pure `joinIds`                                                                                            |
| `useFloating.ts`        | `useFloating.svelte.ts`        | Accepts element getters `() => HTMLElement                                                                                                                                                        | null`and reactive configuration, using`$effect` to attach scroll and resize listeners and compute floating styles and side |
| `useDataTable.ts`       | `useDataTable.svelte.ts`       | Accepts reactive rows/columns getters and returns `$state`/`$derived` pagination, sorting, filtering, and row selection controller                                                                |
| `useBrowser.ts`         | `useBrowser.svelte.ts`         | `useResizeObserver`, `useFullscreen`, `useVisibility`, and `useScroll` accepting element getters and cleaning up listeners inside `$effect`                                                       |
| `useAnimateOnScroll.ts` | `useAnimateOnScroll.svelte.ts` | Svelte action `animateOnScroll` and rune helper using `IntersectionObserver`, immediately visible under `reducedMotion()`                                                                         |
| `useGesture.ts`         | `useGesture.svelte.ts`         | Svelte actions (`pan`, `swipe`, `longPress`, `touchRepeat`) plus rune wrappers with identical `PanEvent` and `SwipeDirection` types                                                               |
| `useRovingFocus.ts`     | `useRovingFocus.svelte.ts`     | Svelte action `rovingFocus` managing `tabindex` and logical arrow-key traversal using `rtl.ts` from `packages/core`                                                                               |
| `useScrollSpy.ts`       | `useScrollSpy.svelte.ts`       | Reactive active heading/section tracker powered by `IntersectionObserver` inside `$effect`                                                                                                        |
| `useSortable.ts`        | `useSortable.svelte.ts`        | Move pure functions (`moveItem`, `nearestIndex`) to `packages/core`, and keep group registry and DOM pointer and keyboard drag wiring in `useSortable.svelte.ts`                                  |

<a id="docs-blocks-cli-spec"></a>

### 3.7 Astro Starlight Docs, Metadata Extractor, 48 Blocks, and CLI

`apps/docs` replaces VitePress with Astro Starlight (`@astrojs/starlight`) and `@astrojs/svelte`. Starlight renders static Markdown and MDX pages, provides built-in sidebar navigation and Pagefind search, and hydrates live Svelte 5 demos and blocks cleanly.

**Starlight theming and layout:** `apps/docs` imports `@blessing-ui/core/tokens.css` and maps Starlight CSS custom properties (`--sl-color-*`, `--sl-font`) onto `--bless-*` tokens. A `ThemeBar.svelte` island in the Starlight header controls Blessing UI's three moods (`light`, `dark`, `golden`), six palettes (`megumi` through `tomoya`), and calm motion toggle, keeping `data-theme` synchronized with Starlight's color scheme.

**Svelte 5 metadata extractor (`apps/docs/scripts/meta.ts`):** Because `vue-component-meta` only parses `.vue` files, `apps/docs/scripts/meta.ts` replaces it with a Node 26 TypeScript script backed by the TypeScript Compiler API and `svelte2tsx` (from `svelte-check`'s toolchain). For every public `.svelte` component in `packages/svelte/src/components/`, the script extracts:

1. Props (name, TypeScript type string, required flag, default value, JSDoc description, and whether `$bindable`).
2. Callback props (`on*` handlers separated cleanly in the API table).
3. Snippets (`children` and named `Snippet` props with slot parameter types).
4. Exported imperative methods (`export function ...`).
   The script writes `apps/docs/src/generated/meta.json` consumed by `PropsTable.astro`.

**Component pages and demos:** `apps/docs/scripts/pages.ts` reads the shared catalog registry (`components.ts` with all 8 groups and 442 unique public components) and scaffolds `.mdx` pages under `apps/docs/src/content/docs/components/`. Each page imports its Svelte 5 demos from `apps/docs/src/demos/*.svelte`, mounts them inside `<Demo title="...">` with `client:load`, and embeds the raw `.svelte` source code via `?raw` imports so code samples never drift from live demos.

**Block preview frames and all 48 blocks:** Every block in `apps/docs/src/blocks/<slug>/` keeps its clean architecture (`meta.ts`, `domain.ts`, `api.ts`, optional `use<Name>.svelte.ts`, `index.svelte`, and optional `parts/*.svelte`). Pure `domain.ts` and `api.ts` files carry over directly from the existing blocks without rewrite. `apps/docs/scripts/blocks.ts` generates:

1. `apps/docs/src/generated/blocks.json` (ordered registry of all 48 blocks).
2. A Starlight MDX page at `apps/docs/src/content/docs/blocks/<slug>.mdx` with `<BlockDemo>` showing the live iframe, component chips, source file viewer, and `npx blessing-ui add <slug>` instructions.
3. A chromeless Astro preview route at `apps/docs/src/pages/blocks/<slug>-frame.astro` that loads only `tokens.css`, Blessing UI styles, and `<Block client:load />` with zero Starlight chrome so media queries and Playwright `blocks.mjs` test the block in isolation.

The table below groups all 48 blocks into four migration waves of 12 blocks each.

| Block wave                                | Count | Block slugs                                                                                                                          |
| ----------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Wave B1 (Shell, auth, marketing)          | 12    | `header`, `footer`, `home`, `landing`, `pricing`, `signin`, `onboarding`, `states`, `status`, `release`, `help`, `site`              |
| Wave B2 (Content, reading, media)         | 12    | `article`, `news`, `story`, `character`, `staff`, `onair`, `podcast`, `station`, `study`, `course`, `community`, `search`            |
| Wave B3 (Communication, productivity)     | 12    | `assistant`, `chat`, `inbox`, `meet`, `calendar`, `project`, `tickets`, `support`, `timesheet`, `files`, `profile`, `settings`       |
| Wave B4 (Commerce, operations, analytics) | 12    | `dashboard`, `data-page`, `developers`, `bank`, `billing`, `checkout`, `orders`, `product`, `booking`, `trip`, `health`, `warehouse` |

**Block CLI (`packages/svelte/bin/blessing-ui.mjs`):** The zero-dependency Node 26 CLI keeps `blessing-ui list` and `blessing-ui add <block...> [--dir <folder>] [--force]`. Three targeted updates apply:

1. Scan `.svelte`, `.svelte.ts`, and `.ts` files for sibling block imports (`../<slug>/`) and external package imports.
2. Ignore `"svelte"`, `"svelte/*"`, `"blessing-ui"`, `"@blessing-ui/svelte"`, and `"@blessing-ui/core"` when collecting third-party install instructions (still reporting packages such as `@unovis/svelte`).
3. Detect SvelteKit projects (`svelte.config.js`, `svelte.config.ts`, or `svelte.config.mjs`) to default the target folder to `src/lib/features`, falling back to `src/features` in plain Vite apps.

<a id="testing-e2e-ci-spec"></a>

### 3.8 Testing, Playwright E2E, Visual Diff, and CI/Release Pipelines

**Unit and SSR tests:** `packages/svelte` runs Vitest with `@sveltejs/vite-plugin-svelte` and `@testing-library/svelte` (plus Svelte 5 `mount`, `unmount`, `flushSync` where low-level lifecycle checks are needed). `packages/svelte/src/ssr.test.ts` renders every demo using `render()` from `svelte/server`, injects the HTML into jsdom, hydrates it with `hydrate()`, and fails on any server error or hydration warning.

**Consumer tarball check (`e2e/consumer/check.mjs`):** Pack tarballs for `@blessing-ui/core` and `packages/svelte`, unpack them directly into `e2e/consumer/node_modules/` (avoiding unpublished registry lookups), run `svelte-check --tsconfig ./tsconfig.json`, build `ENTRY=one` (`BlessButton` only) and `ENTRY=all` (entire catalog) with Vite, and enforce:

1. Single-component CSS contains `--bless-color-accent:` and excludes `.bless-datatable`.
2. Single-component gzip budgets stay within `<= 4500 B` CSS and `<= 3500 B` JS.
3. Full-catalog gzip budgets stay within `<= 90000 B` CSS and `<= 430000 B` JS. The Svelte catalog measured `390254 B` gz JS.
4. `sizes.mjs` records per-component gzip cost into `apps/docs/src/generated/sizes.json`.

**Playwright E2E (`e2e/`):** Update `e2e/sweep.mjs`, `axe.mjs`, `motion.mjs`, `interact.mjs`, `blocks.mjs`, `visual.mjs`, `affected.mjs`, and `changed.mjs` to serve `apps/docs/dist` on port `4173` (via `pnpm --filter docs preview --port 4173`) and match Astro Starlight routes (`/components/<slug>/`, `/blocks/<slug>-frame/`). Keep the full browser matrix: Chromium, Firefox, WebKit, dedicated `axe-core` runner, dedicated `motion` runner, and non-blocking `visual.mjs` diff against the previous commit.

**GitHub Actions (`.github/workflows/ci.yml` and `.github/workflows/release.yml`):**

1. Upgrade every `actions/setup-node` step from `node-version: 24` to `node-version: 26`.
2. Run `packages/core` tests and build, `packages/svelte` `svelte-check`, unit/SSR tests, build, and `e2e/consumer/check.mjs`.
3. Run frozen `packages/vue` tests and build whenever `packages/core/**` or `packages/vue/**` changes so the legacy package stays green.
4. Build `apps/docs`, upload `apps/docs/dist` as `docs-dist`, run the 5-job Playwright matrix, and deploy `apps/docs/dist` to Cloudflare Pages (`blessing-ui`) on pushes to `main`.
5. Update `release.yml` to run on Node 26, match package versions against tags, and preserve npm OIDC trusted staging (`npm stage publish --provenance --access public`) with 2FA approval.

<a id="contracts"></a>

## 4. Falsifiable Contracts

Every migration milestone must satisfy the eight Hoare contracts below. No phase closes while any applicable contract fails.

<a id="contract-c1"></a>

### Contract C1: Runtime, Branching, and Workspace Integrity

- **Precondition `P`:** `mise.toml` pins Node 26 and `pnpm` 12. The active git branch does not start with `bb/`. Git tag `vue-v0.14-frozen` points to the last single-package Vue commit.
- **Operation `C`:** Run `pnpm install`, `pnpm -r typecheck`, and `pnpm -r test` from the repository root.
- **Postcondition `Q`:** `node -v` prints `v26.x`. Every workspace package typechecks and passes tests with exit code `0`.
- **Invariant `I`:** Frozen `packages/vue` keeps all existing public exports, Nuxt module behavior, resolver behavior, and passing unit tests after monorepo restructuring.
- **Failure behavior:** If any tool or dependency fails on Node 26 or breaks `packages/vue`, stop the current phase and fix the breakage before advancing.

<a id="contract-c2"></a>

### Contract C2: Core Package Purity and Design Token Contrast

- **Precondition `P`:** All framework-free tokens, shared stylesheets, 29 helpers, 24 utilities, and `locales/id.ts` reside in `packages/core`.
- **Operation `C`:** Run core purity checks, `tokens.test.ts`, and `packages/core` build.
- **Postcondition `Q`:** Zero files in `packages/core` import `"vue"`, `"svelte"`, `"@nuxt/kit"`, or VitePress. All text, muted text, and six accent palettes pass WCAG 2.1 AA (`>= 4.5:1`) across Daylight, Golden hour, and Night moods. Hover lift drops to `0px` under `prefers-reduced-motion: reduce` and `[data-motion="calm"]`.
- **Invariant `I`:** `tokens.css` defines only plain CSS custom properties with zero Tailwind or preprocessor dependencies.
- **Failure behavior:** Any framework import or contrast ratio below `4.5:1` fails CI immediately.

<a id="contract-c3"></a>

### Contract C3: Reactive Runes and Context Isolation

- **Precondition `P`:** All 17 reactive modules live in `packages/svelte/src/runes/*.svelte.ts`.
- **Operation `C`:** Execute unit and SSR tests for every rune module in both Node (SSR) and jsdom (browser) environments.
- **Postcondition `Q`:** Importing and invoking any rune on the server never accesses undefined `window` or `document` globals. `useTheme` defers storage restoration to a microtask so initial hydration matches SSR HTML. Every DOM observer or event listener disconnects on effect teardown.
- **Invariant `I`:** Singleton stores (`toastState`, `dialogState`, `loadingBarState`) expose clean reset hooks for isolated tests and never leak timers across test cases.
- **Failure behavior:** Any SSR ReferenceError or leaked listener fails the rune test suite and blocks Phase 3.

<a id="contract-c4"></a>

### Contract C4: Svelte 5 Component API, Structural Rules, and SSR Parity

- **Precondition `P`:** A component wave is migrated into `packages/svelte/src/components/`.
- **Operation `C`:** Run `svelte-check`, Vitest unit tests, `svelte-order.test.ts`, `props-copy.test.ts`, `bindable-callback.test.ts`, `labels.test.ts`, and `ssr.test.ts`.
- **Postcondition `Q`:** Zero TypeScript or Svelte compiler errors occur. Zero components use Svelte 4 legacy syntax (`export let`, `$:`, `createEventDispatcher`, `<slot>`). Every component renders via `svelte/server` `render()` and hydrates cleanly with zero hydration warnings.
- **Invariant `I`:** Every public component preserves keyboard navigation, ARIA attributes, label-pack overrides, and BEM class hooks defined in `DESIGN.md`.
- **Failure behavior:** Any compiler warning, hydration mismatch, or failed unit test blocks merging that wave.

<a id="contract-c5"></a>

### Contract C5: Packaging, Tree-Shaking, and Consumer Size Budgets

- **Precondition `P`:** `packages/svelte` compiles with `@sveltejs/package` and runs `scripts/postbuild.mjs`.
- **Operation `C`:** Run `node e2e/consumer/check.mjs` against packed tarballs in an isolated Vite plus Svelte 5 app.
- **Postcondition `Q`:** Consumer `svelte-check` exits `0`. Single-component `BlessButton` build includes `--bless-color-accent:`, excludes `.bless-datatable`, and meets gzip budgets (`<= 4500 B` CSS, `<= 3500 B` JS). Full-catalog build meets gzip budgets (`<= 90000 B` CSS, `<= 430000 B` JS).
- **Invariant `I`:** Shipped `.d.ts` files never require optional peer packages (`@tiptap/core`, `@unovis/svelte`, `marked`) to be installed unless the consumer uses those specific integrations.
- **Failure behavior:** Any budget overrun, broken declaration, or leaked CSS causes `e2e/consumer/check.mjs` to exit non-zero.

<a id="contract-c6"></a>

### Contract C6: Astro Starlight Docs, Generated Metadata, and 48 Blocks

- **Precondition `P`:** All migrated components and 48 blocks exist in `packages/svelte` and `apps/docs`.
- **Operation `C`:** Run `pnpm --filter docs meta`, `pnpm --filter docs blocks`, and `pnpm --filter docs build`.
- **Postcondition `Q`:** `meta.json` contains entries for all 442 unique public components generated directly from TypeScript and Svelte source. `blocks.json` lists all 48 blocks. Astro builds `apps/docs/dist` with zero broken links or SSR errors. Every `/blocks/<slug>-frame/` route renders without Starlight chrome.
- **Invariant `I`:** All documentation prose follows ASD-STE100 and TLAS ordering, and code tabs stay synchronized with live `.svelte` demos via `?raw` imports.
- **Failure behavior:** Missing metadata, broken MDX imports, or Astro build errors fail the docs job.

<a id="contract-c7"></a>

### Contract C7: Block CLI Integrity

- **Precondition `P`:** `packages/svelte/dist/blocks/` contains all 48 Svelte blocks and `blocks.json`.
- **Operation `C`:** Run `cli.test.ts` covering `blessing-ui list` and `blessing-ui add` across Vite and SvelteKit fixture directories.
- **Postcondition `Q`:** `list` prints all 48 blocks with group and summary. `add` copies `.svelte`, `.svelte.ts`, and `.ts` files, resolves sibling block dependencies recursively, omits `meta.ts`, refuses to overwrite existing directories without `--force`, defaults to `src/lib/features` in SvelteKit, and reports external peer packages such as `@unovis/svelte`.
- **Invariant `I`:** `bin/blessing-ui.mjs` uses only Node built-in modules (`node:fs`, `node:path`, `node:url`) with zero third-party runtime dependencies.
- **Failure behavior:** Unknown block names exit with code `1` and an actionable error message without modifying user files.

<a id="contract-c8"></a>

### Contract C8: Playwright E2E, Accessibility, Motion, and CI Parity

- **Precondition `P`:** `apps/docs/dist` is built and served on `http://localhost:4173`.
- **Operation `C`:** Run Playwright `sweep.mjs` (Chromium, Firefox, WebKit), `interact.mjs`, `blocks.mjs`, `axe.mjs`, and `motion.mjs`.
- **Postcondition `Q`:** Zero console errors, zero uncaught page errors, zero hydration mismatches, zero critical or serious `axe-core` violations across light, dark, and golden moods, and proven reduced-motion behavior on every page and block.
- **Invariant `I`:** Interactive hit targets meet minimum sizes (`>= 44x44px` touch, `>= 32x32px` pointer), focus remains trapped inside open modals with Escape return, and visual diffs report cleanly in CI without blocking intentional visual changes.
- **Failure behavior:** Any E2E failure blocks Cloudflare Pages deployment on `main`.

<a id="phased-roadmap"></a>

## 5. Phased Execution Plan

Execute the migration in six sequential phases. Each phase produces a self-contained, testable repository state that satisfies its exit gate before work begins on the next phase.

<a id="phase-0"></a>

### Phase 0: Runtime Upgrade and Monorepo Foundation

1. Create git tag `vue-v0.14-frozen` at the current commit for rollback safety.
2. Update `mise.toml` to `node = "26"` and `pnpm = "12"`, and update root `package.json` `engines.node` to `>=26`.
3. Configure `pnpm-workspace.yaml` with `packages/*` and `apps/*`.
4. Move the existing Vue library into `packages/vue` using `git mv` to preserve git history.
5. Scaffold empty `packages/core`, `packages/svelte`, and `apps/docs` workspace packages.
6. **Exit gate:** Contract C1 passes (`node -v` is `v26.x`, and `packages/vue` tests and build pass unchanged).

<a id="phase-1"></a>

### Phase 1: Shared Core Extraction

1. Move `tokens.css`, `sr.css`, `chart.css`, all 29 pure component helpers, all 24 pure composables, `locales/id.ts`, and their 12 pure test files into `packages/core`.
2. Move component BEM stylesheets into `packages/core/src/styles/` so `packages/svelte` and `packages/vue` import one stylesheet per component.
3. Wire `packages/vue` to import tokens, helpers, utilities, and locales from `@blessing-ui/core`.
4. Add an automated core-purity test that rejects any `vue`, `svelte`, or `@nuxt/kit` import in `packages/core`.
5. **Exit gate:** Contracts C1 and C2 pass with zero regressions in `packages/vue`.

<a id="phase-2"></a>

### Phase 2: Svelte 5 Toolchain, 17 Runes, and Primitives Vertical Slice

1. Configure `packages/svelte` with Svelte 5, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `svelte-check`, Vitest, and `@testing-library/svelte`.
2. Implement all 17 reactive modules in `packages/svelte/src/runes/*.svelte.ts` plus `portal.ts` and their unit and SSR tests.
3. Migrate the first vertical slice of 10 foundational primitives (`BlessSkew`, `BlessButton`, `BlessBadge`, `BlessDash`, `BlessSeparator`, `BlessIcon`, `BlessText`, `BlessSpinner`, `BlessLink`, `BlessThemeToggle`).
4. Build `packages/svelte/scripts/postbuild.mjs` and port `e2e/consumer/check.mjs` to validate the packed Svelte tarball.
5. Port repo-wide invariant tests (`svelte-order.test.ts`, `props-copy.test.ts`, `ssr.test.ts`).
6. **Exit gate:** Contracts C3, C4 (for the slice), and C5 (single-component `BlessButton` size and typecheck) pass.

<a id="phase-3"></a>

### Phase 3: Full Component Catalog Migration (All 446 Components in Waves)

Port the remaining 436 components and their unit tests in eight dependency-ordered waves aligned with the documentation groups. Because every wave builds on lower layers, each wave compiles and passes all tests independently.

The table below accounts for all 446 `.vue` files in `src/components/` across the migration waves.

| Wave     | Catalog scope                                                                                         | Component count | Key dependencies and special checks                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Wave 3.1 | Remaining Primitives (41 public)                                                                      | 41              | `BlessSlideTransition` transition, `BlessClientOnly` SSR guard, `BlessLoadingBar` rune                                              |
| Wave 3.2 | Overlays (21 public + `BlessTour` portal)                                                             | 21              | Native `<dialog>`, Popover API, `useFloating`, `useDialog`, `useToast`, `portal.ts`                                                 |
| Wave 3.3 | Layout and Navigation (78 public + 3 internal: `BlessMenuList`, `BlessOrgChartNode`, `BlessTreeItem`) | 81              | `setContext`/`getContext` pairs (`Accordion`, `Menubar`/`DropdownMenu`), `useRovingFocus`, `useScrollSpy`, `useLink`                |
| Wave 3.4 | Core Forms (Batch A: inputs, selects, dates, toggles, form/field context)                             | 58              | `BlessForm`/`BlessField`, `BlessRadioGroup`/`BlessRadio`, `BlessToggleGroup`/`BlessToggle`, `BlessInputOTP`/`BlessPinPad` freshness |
| Wave 3.5 | Advanced Forms (Batch B: editors, pickers, uploaders, query builder + internal `BlessQueryGroup`)     | 60              | `@tiptap/core` (`BlessEditor`), `BlessSignaturePad` freshness, `BlessSortable` drag-and-drop, `defineExpose` APIs                   |
| Wave 3.6 | Media (22 public) and Mobile (6 public)                                                               | 28              | `BlessWaveform` freshness, `BlessCropper`/`BlessCameraCapture` refs, `useGesture` actions (`BlessSwipeDeck`, `BlessSlideItem`)      |
| Wave 3.7 | Conversation and AI (55 public)                                                                       | 55              | `BlessMarkdown` (`marked` peer), `BlessStreamingText`/`BlessReasoning` prop sync, `BlessMessageScroller` virtual scroll             |
| Wave 3.8 | Charts and Data Visualization (93 public)                                                             | 93              | `chart.css`, `@unovis/svelte` (`BlessChart`), pure math from `packages/core` (`radar`, `funnel`, `sankey`, `treemap`, `graph`)      |

Note that 10 components from Phase 2 plus 437 wave slots equal 447 entries because one public component appears in two sidebar groups, covering all 442 unique public components and all 4 internal components (446 total `.svelte` files).

Every wave exits only when `svelte-check`, Vitest unit tests, `ssr.test.ts`, `labels.test.ts`, `svelte-order.test.ts`, `props-copy.test.ts`, and `e2e/consumer/check.mjs` pass.

<a id="phase-4"></a>

### Phase 4: Astro Starlight Docs, 48 Blocks, and CLI

1. Scaffold `apps/docs` with Astro Starlight, `@astrojs/svelte`, and Blessing UI token theme bridge (`ThemeBar.svelte`).
2. Build `apps/docs/scripts/meta.ts`, `apps/docs/scripts/pages.ts`, `apps/docs/scripts/blocks.ts`, and `apps/docs/scripts/shots.mjs`.
3. Migrate guide, design-language, and token documentation pages from `docs/` to `apps/docs/src/content/docs/`.
4. Convert component demos to Svelte 5 (`apps/docs/src/demos/*.svelte`) and generate all 442 component documentation pages.
5. Port all 48 blocks across Waves B1, B2, B3, and B4 into `apps/docs/src/blocks/`, preserving `domain.ts` and `api.ts` and generating `/blocks/<slug>-frame/` routes.
6. Update `packages/svelte/bin/blessing-ui.mjs` and `cli.test.ts`, and ship `dist/blocks/` during `postbuild.mjs`.
7. **Exit gate:** Contracts C6 and C7 pass.

<a id="phase-5"></a>

### Phase 5: Playwright E2E, Visual Diff, Documentation Updates, and CI/Release

1. Point Playwright suites (`sweep.mjs`, `axe.mjs`, `motion.mjs`, `interact.mjs`, `blocks.mjs`, `visual.mjs`, `affected.mjs`, `changed.mjs`) at `apps/docs/dist`.
2. Run the full multi-browser Playwright suite (Chromium, Firefox, WebKit), `axe-core`, and reduced-motion suite, fixing every defect found.
3. Update `.github/workflows/ci.yml` and `.github/workflows/release.yml` for Node 26, monorepo filters, Astro Starlight build/deploy, and npm OIDC staging.
4. Update `DESIGN.md`, `DESIGN-LANGUAGE.md`, `README.md`, and `CHANGELOG.md` to document Svelte 5 as the primary library, frozen Vue maintenance status, Astro Starlight docs, and Node 26.
5. Run a personal-information scan across the diff before pushing or releasing.
6. **Exit gate:** All eight contracts (C1 through C8) pass in full.

<a id="approved-decisions"></a>

## 6. Approved Decisions

Both architectural choices are locked before Phase 0 starts:

1. **CSS delivery:** `packages/svelte` uses external plain BEM `.css` files shared in `packages/core/src/styles/`. Each component imports its own `.css` file for tree-shaking while keeping `(0, 1, 0)` specificity and cross-component selectors intact.
2. **npm package naming:** `packages/svelte` publishes under the unscoped `blessing-ui` package name with zero runtime dependency on an external `@blessing-ui/core` npm package (`packages/core` stays `"private": true` in the monorepo and its compiled helpers, tokens, and CSS ship inside `packages/svelte/dist/`). `packages/vue` stays frozen in the monorepo as `@blessing-ui/vue` alongside the git tag `vue-v0.14-frozen`. The version stays below 1.0.0 while the library is in active development, so the first Svelte release is 0.15.0 (decided 2026-12-15).

<a id="proof-plan"></a>

## 7. Proof Plan

Every contract maps to exact automated commands run on Node 26. No milestone is complete until its commands pass on the latest diff.

The table below lists the proof commands and required outcomes for Contracts C1 through C8.

| Contract                           | Proof command                                                                      | Required proof                                                                                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| C1 Runtime and workspace           | `node -v && git branch --show-current && pnpm -r typecheck && pnpm -r test`        | Node `v26.x`, branch without `bb/` prefix, exit code `0` across all packages including frozen Vue                           |
| C2 Core purity and contrast        | `pnpm --filter @blessing-ui/core test && pnpm --filter @blessing-ui/core build`    | Zero Vue or Svelte imports in `packages/core`, WCAG AA `>= 4.5:1` across all 3 moods and 6 palettes                         |
| C3 Reactive runes and SSR          | `pnpm --filter blessing-ui test src/runes`                                         | All 17 rune modules pass browser and SSR isolation tests with zero leaked listeners                                         |
| C4 Svelte 5 API and SSR parity     | `pnpm --filter blessing-ui check && pnpm --filter blessing-ui test`                | Zero `svelte-check` errors, all component, order, prop-copy, callback-freshness, label, and SSR hydration tests pass        |
| C5 Packaging and size budgets      | `pnpm --filter blessing-ui build && node e2e/consumer/check.mjs`                   | Consumer `svelte-check` passes, `BlessButton` CSS `<= 4500 B` gz and JS `<= 3500 B` gz, full catalog within budget          |
| C6 Astro Starlight docs and blocks | `pnpm --filter docs meta && pnpm --filter docs blocks && pnpm --filter docs build` | `meta.json` covers 442 public components, `blocks.json` covers 48 blocks, Astro build succeeds cleanly                      |
| C7 Block CLI                       | `pnpm --filter blessing-ui test src/cli.test.ts`                                   | `list` and `add` pass for Vite and SvelteKit targets with recursive sibling resolution and zero overwrite without `--force` |
| C8 Playwright E2E and CI parity    | `pnpm e2e`                                                                         | Chromium, Firefox, WebKit sweeps, `interact`, `blocks`, `axe-core`, and `motion` suites exit `0`                            |
