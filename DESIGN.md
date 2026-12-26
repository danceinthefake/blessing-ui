# Blessing UI — design document

> **Historical design and implementation record.** For new work, follow the [Phase 11 design specification](design/README.md) and [design review process](DESIGN-LANGUAGE.md#design-review-process). The original rules below include earlier choices for shape, movement and color.

Blessing UI is a Svelte 5 component library. The docs site is VitePress in `apps/docs`. Vue 0.14 stays frozen in `packages/vue`.

The visual language comes from saenai.tv. The notes stay outside this repository. The story is on the [story page](https://ui.blessing.id/design/story/). The UI is gray. One accent family supplies color. Megumi pink is the default. Five more accents use `data-palette`. Plates stay upright and lean when they need attention.

Writing standard: all prose follows ASD-STE100. See the "Writing standard" section in [README.md](./README.md).

Before implementation, follow the [design review process](DESIGN-LANGUAGE.md#design-review-process). Choose the leading principle for each interaction and explain how the others support it.

## 1. Principles

1. **Tokens first.** Every component reads `--bless-*` only. No hard-coded colors, sizes, or durations in components. Theming = override custom props.
2. **Square plates that lean on attention.** One shape: the upright plate with a square outline, for everything from a button to an avatar. It leans −10° (`--bless-lean`) while hovered, focused or pressed. Content counter-skews so text stays upright. Only big display type leans at rest. The circles are the radio, the knob and the gauge, where the circle is the function. Rules: [design language](https://ui.blessing.id/design/) and [conventions](https://ui.blessing.id/guide/conventions/).
3. **Color means chosen.** Idle things are ink and outline. The accent appears only on what is selected, active, open, pressed or done, plus the focus ring and links. Hover never adds color.
4. **Fluid, one breakpoint.** `clamp()` for type. Single `800px` breakpoint for layout changes.
5. **Quiet motion.** Hover = opacity `.6` over `.3s`, plus the lean. No bounces. Respect `prefers-reduced-motion`.
6. **Light DOM, plain CSS.** Each component imports a plain BEM stylesheet from `packages/core`. Classes use `bless-<component>__<part>`. Overrides are ordinary CSS. There is no shadow DOM and no CSS-in-JS.
7. **Accessible by default.** Fix what saenai.tv lacked: visible focus ring, `aria-*` on modal/drawer/tabs, AA contrast on text (accent-soft is decorative only).
8. **No Tailwind dependency.** Consumers can map tokens into Tailwind v4 `@theme`. The library itself stays plain CSS.

## 2. Tokens (done — `tokens.css`)

| Group              | Props                                                                                                                                                                                                                                | Notes                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Color              | `--bless-color-{text,text-muted,bg,surface,surface-2,watermark,accent,accent-text,accent-soft,accent-2,danger,danger-text,badge,warning,success,info,info-text,on-accent,on-text,on-light,border,rule,backdrop,media-bg,chart-1..5}` | semantic names        |
| Font               | `--bless-font-sans`, `--bless-font-weight-{thin,light,normal,bold}`                                                                                                                                                                  | Roboto + Noto Sans JP |
| Type scale         | `--bless-text-{2xs,xs,sm,md,lg,xl,headline,display}`                                                                                                                                                                                 | `clamp()` 8→151px     |
| Leading / tracking | `--bless-leading-{none,tight,normal}`, `--bless-tracking-{tight,normal,wide,wider}`                                                                                                                                                  |                       |
| Space              | `--bless-space-{1,2,3,4,6,8,12,16}`                                                                                                                                                                                                  | 4px base              |
| Shape              | `--bless-lean`, `--bless-skew`, `--bless-skew-counter`, `--bless-lean-transition`, `--bless-petal` / `--bless-radius{,-plate,-petal,-petal-lg}` (all 0, override points), `--bless-border-width`, `--bless-dash-width`               |                       |
| Elevation          | `--bless-shadow-plate` (hard 1px accent offset), `--bless-shadow-{none,md}`                                                                                                                                                          | no blur anywhere      |
| Motion             | `--bless-duration-{fast,base,slow,slower}`, `--bless-ease-{in-out,out,linear}`, `--bless-hover-opacity`, `--bless-press-scale`                                                                                                       |                       |
| Layout             | `--bless-sidebar-width`, `--bless-sidebar-inner`, `--bless-content-max`, `--bless-z-{bg,nav,modal}`                                                                                                                                  |                       |

Dark theme ✅: the library redefines gray, border, rule, backdrop, and shadow tokens. `--bless-font-weight-thin` changes from 100 to 300, because light-on-dark text looks thinner. This applies under `prefers-color-scheme: dark` (unless `data-theme="light"`) and under `:root[data-theme="dark"]`. The fills of the accent keep their color. Each palette's `accent-text` is lifted to 4.5:1 on the dark grays. The library sets `color-scheme`, so native controls follow. `useTheme()` and `BlessThemeToggle` manage the attribute and `localStorage`.

## 3. Component roadmap

The phase records below are history. Most phases were built in the Vue library before the move to Svelte 5. Thus, words such as composable, slot, `.vue`, and VitePress in them refer to that time. Sections 4 and 5 give the current rules.

Order = build order. Each row: saenai.tv origin → generic component.

### Phase 1 — primitives

- [x] `BlessSkew`: the plate: leans on attention (`skewX(var(--bless-skew))`), counter-skews slot text. Base for label/button/tab. Props: `as`, `color` (`text|accent|danger|surface`).
- [x] `BlessButton`: `BlessSkew` + `<button>`/`<a>`. Props: `variant` (`solid|outline|ghost`), `color`, `size` (`sm|md|lg`), `href`, `disabled`, `loading`. Hover opacity, focus ring.
- [x] `BlessBadge`: `NEW!` label, ink by default. Props: `color`, `variant`, `scaled` (`scale(.8)`).
- [x] `BlessDash`: 10×1px separator pseudo (date ― badge). Inline.
- [x] `BlessIcon`: slot-based SVG wrapper, `size`, `currentColor`.
- [x] `BlessText`: typographic helper. Props: `size` (token key), `weight`, `muted`, `tracking`.

### Phase 2 — layout

- [x] `BlessWatermark`: oversized thin background word that leans at rest (`"News"`). Props: `text`, `position` (`top-right` default). `aria-hidden`.
- [x] `BlessSection`: heading + optional `BlessWatermark` + slot.
- [x] `BlessEyecatch`: anime title card. Props: `kicker`, `title`, `num`, `headingLevel`, `accent`. The slash wipes in on first view.
- [x] `BlessStage`: page shell: fixed sidebar (22% / 200px inner) + content (`max 1300px`). Collapses to drawer ≤800px. Slots: `sidebar`, `default`, `footer`.
- [x] `BlessSidebarNav`: vertical nav list. Props: `items[{label,to,badge}]`, `active`. Emits `select`.
- [x] `BlessStage` drawer: mobile off-canvas sidebar. Focus moves in, `Esc` closes, closed = `inert`. (A standalone `BlessDrawer` came in Phase 6.)
- [x] `BlessBackground`: tiled texture layer, `z:-1`, `offset` variants.

### Phase 3 — content

- [x] `BlessCard`: flat surface, square, optional label on top.
- [x] `BlessList` / `BlessListItem`: date + dash + badge + title row (news pattern).
- [x] `BlessTabs`: tab labels that lean on attention. `v-model`, roving tabindex, `role=tablist`.
- [x] `BlessModal`: hash-routable (`?modal=id` or `#id`), `Esc`, focus return. Replaces saenai character modal.
- [x] `BlessGallery`: lightbox with prev/next (fancyBox replacement). `BlessModal` + keyboard nav.
- [x] `BlessTable`: station/credits table (onair, staff-cast). Responsive: stacked rows ≤800px.

### Phase 4 — media (optional, defer)

- [x] `BlessAudioPlayer`: sample player (Aniplex sound player analog). Native `<audio>`. Play is ink at rest, accent while playing.
- [x] `BlessSplash`: first-visit intro overlay, `localStorage` flag, reduced-motion skips.

## 3b. Roadmap v2 — shadcn parity

Target: cover [shadcn/ui's component list](https://ui.shadcn.com/docs/components) with the Blessing look. Same rules: native platform first, tokens only, no runtime dependency beyond Vue. Forms leave the non-goals list.

### Already covered (v1 name → shadcn)

`BlessButton`→Button · `BlessBadge`→Badge · `BlessCard`→Card · `BlessTabs`→Tabs · `BlessModal`→Dialog · `BlessTable`→Table · `BlessDash`→Separator (inline) · `BlessStage`→Sidebar + Sheet (mobile) · `BlessSidebarNav`→Navigation Menu (vertical) · `BlessText`→Typography · `BlessGallery`→Carousel (modal form).

### Phase 5 — native-backed primitives (no JS positioning)

- [x] `BlessSeparator`: block `<hr>` / vertical. `BlessDash` stays inline
- [x] `BlessLabel`: `<label>`, required mark, muted hint
- [x] `BlessInput`: `<input>` text/email/number/…. A line you write on, the accent line grows under it while you write, `invalid` state, `#prefix` `#suffix`
- [x] `BlessTextarea`: auto-grow via `field-sizing: content` + rows fallback
- [x] `BlessCheckbox`: native `<input type=checkbox>` with a square box. The box takes the accent when checked. `indeterminate`
- [x] `BlessRadioGroup` / `BlessRadio`: `role=radiogroup`, arrow keys are native
- [x] `BlessSwitch`: `<input type=checkbox role=switch>`
- [x] `BlessSelect`: styled native `<select>` (no custom listbox, see Phase 7 for Combobox)
- [x] `BlessSlider`: `<input type=range>`, accent fill via gradient
- [x] `BlessProgress`: `<progress>` styled. Indeterminate. A finished bar runs past its track (overflow, once)
- [x] `BlessSkeleton`: breathing block (no shimmer), `width`/`height`/`lines`
- [x] `BlessAvatar`: img + fallback initials, `size`, `lean` (leans on attention)
- [x] `BlessAspectRatio`: `aspect-ratio` wrapper
- [x] `BlessAlert`: inline notice, `color`, `#icon` `#title`, dismissible
- [x] `BlessCollapsible`: `<details>`/`<summary>`, `v-model:open`
- [x] `BlessAccordion`: group of `BlessCollapsible`, `type` single/multiple (`name` attr gives native exclusivity)
- [x] `BlessToggle` / `BlessToggleGroup`: pressed button(s), `aria-pressed`, single/multiple
- [x] `BlessBreadcrumb`: `<nav aria-label>` + `<ol>`, drawn separators
- [x] `BlessPagination`: page list + prev/next, `v-model`, `siblings`, ellipsis
- [x] `BlessScrollArea`: thin custom scrollbar via `scrollbar-width` + `scrollbar-color`, fade edges
- [x] `BlessKbd`: keycap
- [x] `BlessForm` / `BlessField`: `<form novalidate>` wrapper, field wiring label→control→error, `aria-describedby`. Validation via native Constraint API (`setCustomValidity`), no schema lib

### Phase 6 — floating (Popover API + one positioning composable)

Decision: use the native **Popover API** (`popover` attribute, top layer, light-dismiss) and `useFloating()` (about 60 lines: anchor rect, flip, shift). If edge cases pile up, revisit `@floating-ui/dom`. Later, add `anchor-name` CSS anchor positioning as a progressive upgrade (done in Phase 53).

- [x] `useFloating(anchor, floating, { placement, offset })`
- [x] `BlessPopover`: trigger + content, `v-model:open`, placement
- [x] `BlessTooltip`: hover/focus, delay, `role=tooltip`, `aria-describedby`
- [x] `BlessHoverCard`: `BlessPopover` with hover intent
- [x] `BlessDropdownMenu`: `role=menu`, items/checkbox/radio/separator/sub, roving focus, typeahead
- [x] `BlessContextMenu`: `BlessDropdownMenu` on `contextmenu`
- [x] `BlessMenubar`: horizontal bar of `BlessDropdownMenu`s, ←→ across menus
- [x] `BlessSheet`: side panel on `<dialog>` (extract from `BlessStage` drawer), `side` left/right/top/bottom
- [x] `BlessDrawer`: bottom sheet with drag handle (mobile). Alias of `BlessSheet side=bottom` + touch drag
- [x] `BlessAlertDialog`: `BlessModal` preset: `role=alertdialog`, no backdrop dismiss, focus on cancel
- [x] `BlessToaster` / `useToast()`: `role=status` region, stack, auto-dismiss, `action`. Square cards (Sonner equivalent)

### Phase 7 — composite

- [x] `BlessCommand`: command palette: input + filtered list, `⌘K`, groups, `role=listbox`, in `BlessModal`
- [x] `BlessCombobox`: `BlessInput` + `BlessPopover` listbox, `aria-activedescendant`, `multiple`, `creatable`
- [x] `BlessCalendar`: month grid, `role=grid`, keyboard nav, `min`/`max`, range. `Intl.DateTimeFormat`, no date lib
- [x] `BlessDatePicker`: `BlessInput` + `BlessPopover` + `BlessCalendar`. Native `<input type=date>` fallback on touch
- [x] `BlessInputOTP`: n single-char inputs, paste, `autocomplete=one-time-code`
- [x] `BlessDataTable`: `BlessTable` + sorting, selection, pagination, column visibility. Headless `useDataTable()`, no TanStack
- [x] `BlessCarousel`: inline scroll-snap slider, prev/next, dots, autoplay. `BlessGallery` reuses it
- [x] `BlessResizable`: split panes, `role=separator` `aria-valuenow`, keyboard resize
- [x] `BlessNavigationMenu`: horizontal top nav with mega-panels (`BlessPopover`), for non-sidebar layouts

### Phase 8 — theming

- [x] Dark tokens: OS-following + `data-theme` override, `--bless-color-backdrop` / `--bless-color-media-bg` extracted from hard-coded scrims
- [x] `useTheme()`: `light|dark|system`, persisted, `isDark`
- [x] `BlessThemeToggle`: `mode` switch (☀/☾ button) or group (`BlessToggleGroup`)

### Phase 9 — shadcn additions (2026-09 list)

- [x] `BlessSpinner`: outline square with one open edge, ink, `role=status`. `BlessButton loading` renders it
- [x] `BlessEmpty`: icon / title / description / actions, dashed frame or plain
- [x] `BlessButtonGroup`: joined `BlessButton`s, horizontal / vertical, `role=group`
- [x] `BlessInputGroup`: shared surface + underline around any control, `#prefix` `#suffix` addons (text or button)
- [x] `BlessItem`: media + title + description + actions row, `href` → `<a>`, plain / outline / surface

### Phase 10 — conversation

- [x] `BlessMessage`: avatar + header + body + footer, `align`, `compact` for grouped runs
- [x] `BlessBubble`: surface/accent/outline/plain, square (no tail), line-clamp collapsible, reactions
- [x] `BlessMarker`: status / note / separator / border, shimmer
- [x] `BlessAttachment`: ext or image media, uploading (spinner / `BlessProgress`), error, remove
- [x] `BlessMessageScroller`: ResizeObserver follow-at-bottom, `reach-top` + `loadHistory()` offset restore, jump-to-latest
- [x] `BlessQuestionnaire`: steps on `BlessRadioGroup` / `BlessCheckbox` / `BlessTextarea`, required + skip, 1–9 shortcuts, `BlessProgress`

Skipped from shadcn: Direction (RTL is built in instead, see below), and Native Select, Sidebar, and Toast (covered by `BlessSelect`, `BlessStage`, and `BlessToaster`).

### Phase 11 — chart

Decision: **Unovis** (`@unovis/vue`) is the documented pairing that the consumer installs. It is SVG and themed with CSS variables, and it has the same wrapper shape that shadcn uses. The library imports nothing from it.

- [x] `--bless-color-chart-{1..5}`: categorical palette, light and dark variants, all ≥3:1 on bg and surface
- [x] `BlessChart`: `<figure>` frame: title / description / height / legend, maps bless tokens → `--vis-*` (+ `--vis-dark-*`) for palette, axis, tooltip, crosshair

### Phase 12 — gap fill, native-first (from a broader component list)

- [x] `BlessRating`: radios in a fieldset, glyphs lean on attention, ink hover preview, click current to clear
- [x] `BlessFileInput`: `<input type=file>` + drop zone, file list with remove
- [x] `BlessColorPicker`: `<input type=color>` well + preset swatches
- [x] `BlessPasswordMeter`: `<meter>` scored by pluggable rules, rule list
- [x] `BlessSteps`: `<ol>` stepper, `aria-current=step`, done steps clickable
- [x] `BlessTimeline`: `<ol>` with rail, colored dots, item slot
- [x] `BlessIndicator`: count / dot badge on a wrapped element
- [x] `BlessContainer` / `BlessStack`: layout utilities
- [x] `BlessScrollTop`: fixed button after a scroll threshold
- [x] `BlessListbox`: `role=listbox`, single / multiple, arrows / Home / End / typeahead
- [x] `BlessTree`: nested `<details>`, `role=tree`, `v-model:selected`
- [x] `BlessSwap`: checkbox with two faces, fade / rotate / flip

### Phase 13 — gap fill, medium

- [x] `BlessInputMask`: `applyMask` / `unmask` over `BlessInput`, `update:raw`
- [x] `useScrollSpy()`: IntersectionObserver, topmost intersecting id
- [x] `BlessBottomTabs`: `variant` bar (fixed, labels) or dock (floating, icons). `inline` for previews
- [x] `BlessSpeedDial`: FAB, staggered fan-out, four directions, Esc / blur close
- [x] `BlessVirtualScroller`: fixed row height window + overscan, `scrollTo(i)`
- [x] `BlessOrderList`: native HTML drag-and-drop + ↑↓ buttons + Alt+arrows, live region
- [x] `BlessPickList`: two `BlessListbox`es, › » ‹ «
- [x] `BlessMockup`: browser / window / phone (the one rounded frame, because it is a device)
- [x] `BlessTour`: `useFloating` to a selector target, spotlight cut-out via box-shadow, centerd steps

### Phase 14 — last cheap ones

- [x] `BlessKnob`: conic-gradient dial over a hidden native `<input type=range>` (keyboard + a11y stay native), pointer drag → angle → value
- [x] `BlessWatermarkOverlay`: tiled rotated-text SVG `background-image` layer, `aria-hidden`, no pointer events
- [x] `BlessSignaturePad`: canvas + pointer events, DPR-aware, `v-model` data URL, `clear()` / `isEmpty()`

### Phase 15 — engine-backed frames (same pattern as Chart)

- [x] `BlessEditor`: toolbar + content frame around a **Tiptap** editor. `@tiptap/vue-3` optional peer, type-only in the lib
- [x] `BlessQrCode`: SVG from a boolean matrix. **uqr** documented as the encoder, consumer-installed

### Phase 16 — PrimeVue gap fill, cheap

- [x] finish the partials: `BlessChip` (removable), `BlessInputNumber` (± / Intl), `BlessPasswordInput` (reveal + meter), `BlessStepper` (panels over `BlessSteps`), `BlessInputTags`
- [x] `BlessToolbar`, `BlessFloatLabel` (CSS-only via `:has` + `:placeholder-shown`), `BlessFieldset`, `BlessPanel`, `BlessMeterGroup`, `BlessSplitButton`, `BlessBlockUI` (`inert`), `BlessInplace`, `BlessDeferredContent`, `BlessConfirmPopup`, `BlessCompare` (`<input type=range>` + `clip-path`), `BlessDataView`
- [x] `useAnimateOnScroll()`

### Phase 17 — PrimeVue gap fill, medium

- [x] `BlessCascadeSelect`: columns per level in a `BlessPopover`, arrows drill / back, opens on the selected path
- [x] `BlessTreeSelect`: `BlessTree` in a `BlessPopover`, single closes, multiple shows chips, `leafOnly`
- [x] `BlessTreeTable`: flattens by expansion and renders through `BlessTable`. Cell slots pass through
- [x] `BlessOrgChart`: recursive `ul/li` with CSS connectors, square nodes, `v-model:selected`
- [x] `useDialog()` + `BlessDialogHost`: promise-based, component or text body, `close(result)` prop

### Phase 18 — mobile (Quasar's touch set)

- [x] `usePan` / `useSwipe` / `useLongPress` / `useTouchRepeat`: pointer-event composables with capture
- [x] `BlessPullToRefresh`: dampened pull at scrollTop 0, `refresh(done)`
- [x] `BlessSlideItem`: pan reveals `#left` / `#right` actions, fire or `sticky`
- [x] `BlessActionSheet`: action list / grid on `BlessDrawer`
- [x] `BlessTabPanels`: swipeable pager with slide transition, `loop`
- [x] `BlessInfiniteScroll`: sentinel + `load(done)`, re-checks short pages
- [x] `BlessLayout`: header reveal, footer, left / right drawers (beside above `breakpoint`, over below, edge-swipe on touch), safe-area tokens
- [x] `--bless-safe-*` tokens

### Phase 19 — Quasar web gaps

- [x] `BlessCircularProgress` (SVG ring), `BlessRange` (two native range inputs), `BlessTimePicker` (`<input type=time>` + datalist), `BlessImg` (lazy, ratio, LQIP placeholder, error), `BlessVideo`, `BlessLoadingBar` + `useLoadingBar` (trickle, nested start/stop, `track()`), `BlessUploader` (XHR with progress + abort, or `upload` event), `BlessParallax`, `BlessSlideTransition` (JS height hooks), `BlessClientOnly`
- [x] `useResizeObserver`, `useFullscreen`, `useVisibility`, `useScroll`

Skipped from Quasar: Ripple, Morph, and Mutation (directive utilities, no bounces). Also skipped: Meta (use `@unhead`), Cookies, WebStorage, and AddressbarColor (VueUse territory). Spinner variants are skipped too, because one spinner is the brand.

Skipped from PrimeVue: Terminal, Ripple / StyleClass / Fluid / KeyFilter (directive utilities), FocusTrap (native `<dialog>` covers it).

RTL ✅ (2026-09-20): logical properties throughout. The skew is mirrored under `[dir=rtl]`. `logicalKey()` swaps ←/→ in keyboard handlers. Named-physical props stay physical. Guide: docs/guide/rtl.

### Phase 20 — Blocks (copy-in sections) ✅

Not components: finished sections that ship as source for you to copy. Each is a vertical slice in `docs/blocks/<slug>/`. A slice has these files: `index.vue`, optional `parts/`, `use<Name>.ts`, `domain.ts`, an `api.ts` port with offline mock, and a docs-only `meta.ts`. `pnpm docs:blocks` scaffolds pages and the sidebar registry. `BlockDemo` previews at desktop and phone width with per-file code tabs. The contract is in `docs/blocks/README.md`.

- [x] Official-site set (front page): News, On Air, Character (hash-routed modals), Staff & Cast, Release, Story, Full site (composition in `BlessStage`, opens full-page)
- [x] App set: Sign in, Dashboard, Settings, Data page, Page states, Pricing, Inbox, Chat, Onboarding

### Phase 21 — interactive and distinctive (proposed 2026-10-02)

Not copied from the list of another library: gaps in direct manipulation, time and numbers, text input, and spatial layout. The rules are the same as in every phase: native platform first, tokens only, no runtime dependency beyond Vue, a keyboard path for every pointer gesture, `prefers-reduced-motion` respected, and RTL via `logicalKey()`. Effort: S is under a day, M is a day or two, and L is several days. Pick from the top. Tier 1 unlocks the rest.

**Tier 1: foundation (build first)**

- [x] `useSortable` + `BlessSortable` (M) ✅: drag to reorder a list or grid. Keyboard reorder (Space grabs, arrows move, Space drops, Esc cancels) with a live-region announcement. Built on `useGesture`. `BlessOrderList` is button-only today and can adopt it. Unlocks Kanban and the reorderable grid.
- [x] `BlessHeatmapCalendar` (S) ✅: contribution-graph grid, one square per day, keyboard-navigable, tooltip per cell, `Intl` weekday and month labels. Needs no new interaction core.
- [x] `BlessMention` (M) ✅: `@` / `#` trigger inside a textarea, suggestions in a `BlessPopover`, inserts a token. Chat and editor use.

**Tier 2: direct manipulation**

- [x] `BlessKanban` (M) ✅: columns of cards, drag between columns, WIP limits. On `useSortable`.
- [x] `BlessCropper` (L) ✅: crop and rotate an image with a square handle frame. Emits a crop rect or a `Blob`. Pairs with `BlessUploader` and `BlessImg`.
- [x] `BlessHotspots` (M) ✅: pins on an image or diagram with popovers, editable or read-only, positions in percent.
- [x] `BlessSwipeDeck` (M) ✅: stack of cards, swipe or keys to accept, reject or skip, with undo. On `useGesture`.
- [x] `BlessSliderCaptcha` (S) ✅: drag a puzzle piece into the gap. A human-check widget, not security.

**Tier 3: time and numbers**

- [x] `BlessCountUp` / `BlessOdometer` (S) ✅: one component, `odometer` for the reels. Numbers roll to a new value. `Intl.NumberFormat`. Static under reduced motion.
- [x] `BlessTimer` (S) ✅: countdown, stopwatch, interval timer. `performance.now()` drift-free.
- [x] `BlessGauge` (M) ✅: semi-circle and linear gauge with zones. Read-only, `role="meter"`. `BlessKnob` and `BlessCircularProgress` do not cover zoned reads.
- [x] `BlessGantt` (L) ✅: bars on a time axis, progress, today line, keyboard + select. `editable` drag-move and resize (+ Alt+arrows), `after` dependency arrows (2026-10-03).

**Tier 4: text and input**

- [x] `BlessShortcutRecorder` (S) ✅: press a combo to record it, conflict detection. Fits `BlessKbd` and `BlessCommand`.
- [x] `BlessDiff` (M) ✅: side-by-side and inline text diff with line numbers.
- [x] `BlessCodeBlock` (S) ✅: copy button, line highlight, tabs per file. Unstyled, a slot takes the consumer's highlighter.
- [x] `BlessMarquee` (S) ✅: ticker with no visible loop point. Pauses on hover and focus. Static under reduced motion.

**Tier 5: layout and spatial**

- [x] `BlessMasonry` (M) ✅: variable-height cards. CSS `grid-template-rows: masonry` where supported, JS column fallback.
- [x] `BlessSplitView` (S) ✅: master / detail with a draggable divider. On `BlessResizable`.
- [x] `BlessRadialMenu` (M) ✅: press-and-hold radial menu on touch, right-click on desktop. Arrow keys cycle.
- [x] `BlessLoupe` (S) ✅: magnifier over an image on hover or touch.

When a component lands: tick it here, add its docs page and test, a README table row, and bump the count in "Numbers that go stale" below.

### Shape ✅ — square everywhere (2026-09-26; supersedes the 2026-09-21 merge below)

Once plates stood upright at rest, the petal read as a leaf: every part is square now, and the teardrop lives only in the mark. `--bless-petal` / `--bless-radius*` stay at 0 as override points. Kept round: radio, knob, CircularProgress (the circle is their function) and the phone Mockup (the device's corners).

#### Earlier: cut + petal merged (2026-09-21)

Cut and petal are one default, with no toggle. The rule is in docs/guide/conventions. If the source site had it, or it is a box or a label, it is cut. If it is ours and round by nature, it is petal. Round by nature means avatars, switches, chips, chat bubbles, fabs, slider thumbs, and count dots. Petal uses `--bless-radius-petal` (acute corners only, flips under RTL). We removed `data-shape`, `setShape`, `BlessShapeToggle`, and the guide page. `--bless-radius` and `--bless-radius-plate` remain at 0 as override points for consumers. Three facts led here. The film site moved to pills. The flower of the circle is soft with a point. Petal avatars read as ours, where circles read as anyone's.

### Numbers that go stale

"144 components" appears on the homepage, README, story, and package description. When the count changes, update all four (`ls src/components/Bless*.vue | grep -v test | wc -l`).

### Contrast policy (axe, 2026-09-20 triage)

- Text tokens meet 4.5:1 on `bg` and `surface` in both themes: `text`, `text-muted`, `accent-text` (per palette), `danger-text`, and `info-text`. Fills and their text are separate tokens where one color cannot do both (2026-09-25: dark `danger` read 4.18:1 as error text. `info` read 3.8:1 as outline text).
- Elevation is one hard 1px accent plate (`--bless-shadow-plate`). No blurred shadows anywhere (2026-09-20, replaced `--bless-shadow-md`).
- Fills (`accent`, `badge`, `danger`, `info`) are deepened per palette to carry white at 4.5:1 (2026-09-26). Components never set small copy in a fill color. `warning`/`success` are fills only (their text is `on-light`/`text`).
- Decorative type (`BlessWatermark`) is excluded from the audit. Disabled controls are exempt by spec.
- `e2e/axe.mjs` sweeps every page in both themes and fails on serious/critical. The count is 0.

### Phase 22 — hardening after 0.2.0 (2026-10-08)

- ✅ `e2e/motion.mjs`: with `prefers-reduced-motion: reduce`, no demo keeps a CSS animation running. The script strips the blanket reset of VitePress, because that reset hides gaps. The slowed turn of the two spinners is allowed as essential motion.
- ✅ `src/ssr.test.ts`: the test renders every docs demo on the server and hydrates it (with teleported markup injected where a framework does it). A crash or a hydration warning fails the test. It found that the `to="body"` teleport of `BlessTour` did not hydrate. The component now waits for mount.
- ✅ Bundle budget: the consumer check caps the whole library at 118 KB gz JS / 38 KB gz CSS (today 115.6 / 36.0 after Phase 23, so about 2.4 KB of JS room is left). We raised the cap on purpose after the third catalog round. Each component adds about 1.6 KB gz. Phase 24 went over it (118.6 / 36.1), so the cap is now 130 KB / 40 KB, again about 10% of room.
- ✅ `labels` on every component that speaks English: Sortable, Kanban, Timer, SliderCaptcha, Cropper, ShortcutRecorder, CodeBlock, Gantt, Calendar, InputNumber, DataTable, DataView, OrderList, and PickList. Single strings use `clearLabel`, `dotsLabel`, or `label`.
- ✅ `BlessCommand` `recent` / `scopes` (2026-10-09): chosen items come back first while the search is empty (`v-model:history`, `persist`). A leading `@` or `#` narrows the search to a group with a chip, and Backspace leaves the group. DataView and SwipeDeck also take `labels.empty`. Known limit, written in `src/ssr.test.ts`: the unit SSR test compiles demos for the browser. It cannot see a parent and child hydration disagreement that only a real `ssrRender` build shows. `e2e/sweep.mjs` on the production build covers it.
- ✅ Remaining English strings made replaceable (Marquee, Uploader, Editor, Attachment, Combobox, FileInput, Pagination, Steps, Tour step name, SliderCaptcha) and Sortable page auto-scroll (2026-10-09). OrderList uses native drag-and-drop, which the browser scrolls itself.
- ✅ `BlessSortable group`: lists trade items by drag or Alt+←/→. Esc restores every list. `transfer` event.
- ✅ Kanban auto-scroll: a held card near the board's edge or the window's top/bottom keeps scrolling (`useAutoScroll`).
- ✅ Third catalog round (2026-10-09, 164 → 169): `BlessSparkline`, `BlessConfetti`, `BlessInfiniteCanvas`, `BlessNodeGraph` (on the canvas), and `BlessTreemap`. Each has docs, a demo, tests, and an interaction flow. Then the rest of the list, 169 → 176 (2026-10-09): `BlessCoachmark`, `BlessOnboardingChecklist`, `BlessDock`, `BlessFormula`, `BlessRangeCalendar`, `BlessAnnotator`, and `BlessScheduler`. Not built, on purpose: PivotBar and SpotlightSearch. MeterGroup is already a share-of-total bar with a legend. Command already has groups, keywords, and shortcuts, and recents and scoping extend it.
- ✅ Visual diff (2026-10-09): `e2e/visual.mjs` renders every component demo, light and dark, on two builds and reports the ones that differ. CI compares against the previous commit as a non-blocking `visual` job with a downloadable `visual-diff` artifact. The job stores no baselines, because they drift per machine. Verification: we changed one color token in a copy of the build, and the job flagged 84 demos and found 292 identical. A build compared with itself gave 0 false changes, apart from live content, which the job reports as unstable.
- ✅ Releases are staged, not published, by CI (2026-10-10). The npm trusted publisher for `blessing-ui` can run only `npm stage publish` and `npm dist-tag`. A `v*` tag makes `release.yml` stage the version and create the GitHub release. A person approves the version on npm with 2FA. On the first try, a direct `npm publish` failed with E403 "OIDC permission denied".
- ⬜ Real-device touch pass (skipped).

### Phase 23 — next catalog round (proposed 2026-10-11)

We checked each name against the 176 existing pages. `BlessToggleGroup` already covers a segmented control, so that item is dropped.

First batch (done, 2026-10-11). These are small, native-first, and the docs and blocks use them.

- ✅ `BlessStat`: KPI tile with a value, a delta, and an optional `BlessSparkline`.
- ✅ `BlessToc`: table of contents that marks the current heading. It builds on `useScrollSpy`.
- ✅ `BlessCopyButton`: copies text with the Clipboard API and shows a "Copied" state to assistive technology.
- ✅ `BlessBanner`: announcement or cookie banner that a person can dismiss, with `persist`.
- ✅ `BlessAffix`: sticky wrapper with an offset.

Second batch. These need more design work.

- ✅ Forms (2026-10-11): `BlessCardInput`, `BlessDurationInput`, and `BlessPhoneInput`. We dropped two items after a check. `BlessTextarea` already has `autogrow`. `BlessInputNumber` already formats currency through `format`, so a separate currency input adds nothing.
- ✅ `BlessTimezonePicker` on top of `BlessCombobox` (2026-10-11). It reads the zones and the offsets from `Intl`, so it ships no zone list.
- ✅ Data display (2026-10-11): `BlessJsonViewer` (on top of `BlessTree`), `BlessTagCloud`, and `BlessPoll` (vote bars). We dropped `BlessReactions`, because `BlessBubble` already has reaction chips.
- ✅ `BlessNotificationInbox` (2026-10-11): a bell with a count and a panel of notices that a person can read and clear. The parent owns the list. No grouping by day in this version.
- ✅ Charts (2026-10-11): `BlessFunnel` and `BlessRadar`. Unovis has no funnel or radar, so both are our own small components. Sankey is a demo on the Chart page, because Unovis has it. Unovis stays a consumer install.
- ✅ `BlessWaveform` for audio (2026-10-11). We dropped the zoom and pan viewer, because `BlessInfiniteCanvas` already pans and zooms any content, an image included.

Each component needs tests, a docs page with a live example, a README row, and a flipped checkbox. This is the build order of Phase 1 to 22.

### Phase 24 — features and cross-cutting work (2026-10-12)

- ✅ One visually-hidden rule (`.bless-sr`) in place of 32 copies. 29 of them lacked `white-space: nowrap`.
- ✅ One safe `localStorage` helper (`readStore`, `writeStore`, `readJson`) in place of seven hand-written `try` blocks.
- ✅ Label packs: `provideLabels` replaces the words of the 43 components that have a `labels` prop, in one place. A ref switches the language at run time. Single-string props and `BlessPasswordMeter` are not covered.
- ✅ `BlessRelativeTime`: "3 hours ago" from `Intl.RelativeTimeFormat`, live. The server writes a plain UTC date so hydration agrees.
- ✅ `BlessForm` `schema`: any Standard Schema, run after the browser checks. Messages show in the `BlessField` with the same `name`. `submit` has a third argument with the schema output.
- ✅ `BlessAvatarGroup`: avatars fused into one plate, the rest in a "+N" plate that names them in its tooltip.
- ✅ `BlessUptimeBar`: one segment per period, up, degraded (striped), down, or no data. Screen readers hear the uptime percent.
- ✅ `BlessThread`: nested comments on `BlessMessage`, replies folded in native `<details>`, indent stops at `maxDepth`.
- ✅ `BlessPinPad`: on-screen keypad, masked dots, a live count for screen readers, hardware digits too.
- ✅ Auto-import: `blessing-ui/resolver` for unplugin-vue-components and the `blessing-ui/nuxt` module. Both read the component list from the built files. Checked from the packed tarball in a Vite app and in a server-rendered Nuxt 4 app.
- ✅ `BlessDataTable` columns: `pin: "start" | "end"` (sticky, offsets measured), `resizable` with a pointer and keyboard handle, `v-model:widths`. Phase 24 is done.

### Phase 25 — reach and review (2026-11-14)

- ✅ Indonesian label pack: `labelsId`, every word of every component with a `labels` prop. Its type requires each key, so a new word without a translation fails the typecheck. A docs section shows it.
- ✅ NuxtLink by default: the `blessing-ui/nuxt` module provides `NuxtLink` as the link component, so the install guide needs no plugin.
- ✅ Label in Name review: a template scan found 86 elements with both a name and text. Most are containers, which the rule does not check. The controls in states that the demos do not show passed axe 4.14 in Chromium: BottomTabs dock with badges, ShortcutRecorder with a value, clickable Steps, Pagination, Calendar days, OrderList, Sortable, SpeedDial, and RadialMenu without icons. No change was needed. Phase 25 is done.
- Watch: TypeScript 7, when vue-tsc supports it.

### Phase 26 — gaps, Indonesian docs, sizes (2026-11-14)

- ✅ Size table: the gzip JS and CSS of each component, measured from the packed package in a real bundler, on a docs page and in CI, so a component that grows shows up. (The visual diff already runs in CI as the `visual` job.)
- ✅ `BlessDescriptions`: a key-value list (`<dl>`) for detail pages: label and value pairs, in one or more columns, with a bordered variant. (No `span` per item: with columns that collapse, a span wider than the row would add columns.)
- ✅ `BlessDateTimePicker`: one field for a date and a time, on top of `BlessDatePicker` and `BlessTimePicker`. The value is an ISO date-time text in local time.
- ✅ `BlessEmojiPicker`: search and pick an emoji, by group, with recent ones first. It ships a small emoji list and has keyboard navigation in the grid.
- ✅ `BlessMarkdown`: render Markdown text with the library's typography. You pass marked's `lexer` (an optional peer), so the library has no run-time import of it, as `BlessEditor` takes its editor. The tokens become VNodes, never `v-html`: raw HTML stays text, and only http, https, mailto, tel, and relative URLs link or load.
- ✅ Indonesian docs: the home, guide, and design pages in Bahasa Indonesia under `/id/` (17 pages), with a language switch. Component and block pages stay English: the switch on them redirects to the English page (a route guard, and `public/_redirects` for direct visits). `e2e/sweep.mjs` fails when an English guide or design page has no Indonesian page. Phase 26 is done.

### Phase 27 — realtime, tools, and media (2026-11-15)

Twelve components, 201 → 213. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, and words in `labelsId`. The whole-library budget goes up again for this round.

- ✅ `BlessPresenceCursors`: the live pointers of other people over an area, each with a name tag. The app sends the positions, for example from Phoenix Presence. It also reports the local pointer, as a fraction of the area.
- ✅ `BlessTypingIndicator`: "Ana is typing…" for one, two, or more people, with three dots that stop under reduced motion.
- ✅ `BlessConnectionStatus`: online, offline, or reconnecting. It reads `navigator.onLine` and takes a prop for the socket state. It speaks a change once, and it stays quiet while the connection is good.
- ✅ `BlessLogViewer`: lines of a log on `BlessVirtualScroller`, with ANSI colors, a filter, and a follow mode that keeps the newest line in view.
- ✅ `BlessCronInput`: a five-field cron expression with a field per part, a check of each part, and the next run times in the local format. (Next run times, not a sentence: a date format from `Intl` needs no grammar in each language.)
- ✅ `BlessKeyValueEditor`: rows of key and value pairs, such as headers or environment variables. A row can be on or off, and a new empty row is always at the end.
- ✅ `BlessQueryBuilder`: filter rules (field, operator, value) in nested "all" and "any" groups. The value is plain data that the app turns into a query.
- ✅ `BlessAudioRecorder`: record from the microphone with `MediaRecorder`, with live levels drawn as bars, pause, and a preview before the app takes the file.
- ✅ `BlessCameraCapture`: a camera preview with `getUserMedia`, a switch between cameras, and a still photo as a `Blob`.
- ✅ `BlessHighlight`: text with the search terms marked by `<mark>`. It ignores case and accents, and it never uses `v-html`.
- ✅ `BlessReadMore`: long text cut to some lines, with a button that shows all of it. The button shows only when the text is cut.
- ✅ `BlessSankey`: flows between nodes as an SVG chart, in columns, with the chart colors and a table for screen readers.
- ✅ Budget: after the round, the whole library is 139.6 KB gz JS and 39.3 KB gz CSS, under the old cap of 143 / 41. The cap is now 154 / 43, again about 10% of room. Phase 27 is done.

### Phase 28 — charts, AI chat, and calendar (2026-11-15)

Thirteen components, 213 → 226. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, and words in `labelsId`. The charts are plain SVG with the chart colors, a hover for each value, and a table for screen readers, as `BlessSankey`.

- ✅ `BlessBarChart`: bars for categories, vertical or horizontal, one or more series, grouped or stacked, with a value axis.
- ✅ `BlessLineChart`: lines or filled areas for one or more series over a number or a date axis, with a crosshair on hover.
- ✅ `BlessDonutChart`: parts of one whole as a donut or a pie, with the total in the center and a legend.
- ✅ `BlessScatterChart`: points on two number axes, with an optional size for each point (a bubble chart).
- ✅ `BlessBoxPlot`: the spread of values in groups: the median, the quartiles, the whiskers, and the outliers.
- ✅ `BlessPromptInput`: the text box of a chat with an assistant. It grows with the text, Enter sends, Shift+Enter adds a line, and the send button becomes a stop button while a reply comes in.
- ✅ `BlessStreamingText`: text that comes in part by part, with a caret at the end. Screen readers get the text once, when it is complete.
- ✅ `BlessToolCall`: one step of an assistant, for example a search, with its name, its status (running, done, or failed), and its input and output in a part that opens.
- ✅ `BlessSuggestions`: a row of ready prompts as chips. A click sends the prompt.
- ✅ `BlessEventCalendar`: a month of events in a grid, with "+3 more" when a day is full, next to the week view of `BlessScheduler`.
- ✅ `BlessFilterBar`: filters as chips in a row (field, operator, value), with a menu to add one. It is a flat form of `BlessQueryBuilder`, with the same data for a rule.
- ✅ `BlessSelectionToolbar`: a toolbar above the selected text in an area, for actions such as Bold, Comment, or Copy.
- ✅ `BlessLightbox`: a full view of one image from a list, with arrows, keys, swipe, and zoom. `BlessGallery` uses it for its viewer.
- ✅ Budget: after the round, the whole library is 151.0 KB gz JS and 41.4 KB gz CSS, under the cap of 154 / 43, so the cap stays. The room left is about 2%, so the next round needs a new cap. Phase 28 is done.

### Phase 29 — more charts, booking, and content pages (2026-11-15)

Twelve components, 226 → 238. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, and words in `labelsId`. The whole-library budget goes up again for this round, to about 10% above the size after it.

- ✅ `BlessHeatmap`: a grid of rows and columns, each cell colored by its value, for example plays by weekday and hour, with a legend of the scale.
- ✅ `BlessHistogram`: raw values in round bins as bars, so the shape of the data shows.
- ✅ `BlessWaterfallChart`: how a start value goes up and down in steps to an end value, with a bar for each step and totals.
- ✅ `BlessBulletChart`: one value against a target and bands (poor, fair, good) in one thin bar, for rows of key numbers.
- ✅ `BlessSlotPicker`: the free times of a day as buttons, in groups such as morning and afternoon, for booking a call.
- ✅ `BlessAvailabilityGrid`: a week of time cells. A drag marks the times when a person is free, and the keyboard works too.
- ✅ `BlessBulkActionBar`: a bar that comes up when rows are selected, with the count, the actions, and a button to clear the selection.
- ✅ `BlessColorSwatches`: a set of ready colors as a radio group, with arrow keys. `BlessColorPicker` uses it for its presets.
- ✅ `BlessPricingTable`: plans side by side, with a monthly or yearly switch, the features of each plan, and one plan that stands out.
- ✅ `BlessChangelog`: release notes, with a version, a date, and the changes in groups (added, changed, fixed).
- ✅ `BlessShortcutSheet`: keyboard shortcuts in groups, with `BlessKbd` keys and a search.
- ✅ `BlessFileTree`: files and folders from a flat list of paths, with an icon for each type, on top of `BlessTree`.
- ✅ Budget: after the round, the whole library is 157.5 KB gz JS and 43.2 KB gz CSS, over the old cap of 154 / 43. The cap is now 173 / 48, about 10% of room. Phase 29 is done.

### Phase 30 — more charts, assistant replies, media, and social parts (2026-11-15)

Sixteen components, 238 → 254. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, and words in `labelsId`.

- ✅ `BlessCandlestick`: the open, high, low, and close of each day, as a thin line and a box, for prices or daily ranges.
- ✅ `BlessSunburst`: a tree of parts as rings around a center, for example budget, team, and item.
- ✅ `BlessDumbbell`: two dots for each row, joined by a line, for before and after, or plan and actual.
- ✅ `BlessWaffle`: a grid of 100 squares that shows parts of a whole.
- ✅ `BlessReasoning`: a panel that folds, with the reasoning of a model, the time it took, and a live state while it thinks.
- ✅ `BlessSources`: the sources of a reply, as a list with the site name and a link, and numbered marks that point to it.
- ✅ `BlessMessageFeedback`: buttons under a reply: good, bad, copy, and retry. A bad mark asks for a reason.
- ✅ `BlessContextMeter`: how much of the context window the tokens use, as a ring, with a breakdown.
- ✅ `BlessTranscript`: lines of text with times. The current line follows the media time, and a click on a line seeks.
- ✅ `BlessChapterList`: the chapters of an episode, with a time and a title, and the current chapter marked.
- ✅ `BlessWorldClock`: the time now in several time zones, side by side.
- ✅ `BlessReadingProgress`: a thin bar that fills as the reader scrolls an article, and the minutes left.
- ✅ `BlessReactions`: emoji reactions with counts. A click adds or removes yours, and a button opens `BlessEmojiPicker`.
- ✅ `BlessActivityFeed`: events with a person, an action, and a time, in groups by day.
- ✅ `BlessLeaderboard`: ranked rows with the place, the change since last time, and the score, with your row marked.
- ✅ `BlessSpreadsheet`: a grid of cells that you edit, with arrow keys, Enter to edit, and paste from a spreadsheet app.
- ✅ Class names: two components may not style the same block of classes. `src/classes.test.ts` checks it. The check found three old clashes (`.bless-time`, `.bless-range`, `.bless-split`), and their classes are now unique.
- ✅ Budget: after the round, the whole library is 168.8 KB gz JS and 45.9 KB gz CSS, under the cap of 173 / 48. Phase 30 is done.

### Phase 31 — more charts, agents, a shop, and developer parts (2026-11-15)

Sixteen components, 254 → 270. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, and words in `labelsId`. Each new component must pass `src/classes.test.ts`.

- ✅ `BlessPyramid`: back-to-back bars for two groups on each row, for example listeners by age.
- ✅ `BlessRadialBar`: rings that fill to a share, one ring for each goal, in one circle.
- ✅ `BlessStreamgraph`: stacked areas around a center line, to show how a mix changes over time.
- ✅ `BlessPareto`: bars from high to low, with a line for the running share of the total.
- ✅ `BlessModelPicker`: a select for a model, with a note, marks for speed and cost, and tags.
- ✅ `BlessAgentPlan`: the steps of an agent, each waiting, running, done, or failed.
- ✅ `BlessChatHistory`: past chats in groups by age, with search, rename, and delete.
- ✅ `BlessVoiceInput`: a microphone button that turns speech into text with the Web Speech API.
- ✅ `BlessOrderSummary`: the lines of an order, then the subtotal, discount, shipping, tax, and total.
- ✅ `BlessCouponInput`: a field for a code, then the saving with a button to remove it, or the error.
- ✅ `BlessShipmentTracker`: the steps of a delivery, with dates and the latest event.
- ✅ `BlessVariantPicker`: the options of a product, such as size and color, with sold-out options crossed out.
- ✅ `BlessReviewSummary`: the average stars, the count, and a bar for each star level that filters.
- ✅ `BlessProfileCard`: a person with a cover, an avatar, a bio, counts, and a follow button.
- ✅ `BlessApiKeyField`: a secret key, hidden by default, with show, copy, and make a new key.
- ✅ `BlessWebhookLog`: sent events with the status, the time, a retry button, and the bodies in a fold.
- ✅ Budget: after the round, the whole library is 179.7 KB gz JS and 49.2 KB gz CSS, over the old cap of 173 / 48. The cap is now 198 / 54, about 10% of room. Phase 31 is done.

### Phase 32 — more charts, reading parts, time and habits, and events (2026-11-15)

Sixteen components, 270 → 286. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method, credit it on the credits page.

- ✅ `BlessBumpChart`: the rank of each item over time, as lines that cross.
- ✅ `BlessLollipop`: a thin stick with a dot for each category, for long lists.
- ✅ `BlessVenn`: two or three circles that overlap, with the count in each part.
- ✅ `BlessRoseChart`: wedges of equal angle whose length is the value.
- ✅ `BlessCodeTabs`: one command in tabs for each package manager, with copy, and the choice kept on the page.
- ✅ `BlessSpoiler`: text hidden under a blur until a click shows it.
- ✅ `BlessFootnotes`: numbered notes, with marks in the text that link to them and back.
- ✅ `BlessGlossary`: a term with a dotted line that shows its meaning on hover or focus.
- ✅ `BlessRecurrencePicker`: a rule that repeats, such as every two weeks on Monday and Thursday, with the rule in a sentence.
- ✅ `BlessOpeningHours`: the hours of each day of the week, with closed days, two shifts, and "Open now".
- ✅ `BlessHabitTracker`: a grid of days for each habit, with check marks, the streak, and the rate.
- ✅ `BlessQuotaUsage`: the limits of a plan as bars, with the use in words and a warning near the end.
- ✅ `BlessSeatPicker`: a map of seats in rows, with free, taken, and chosen seats, and prices by zone.
- ✅ `BlessTicket`: an event ticket with a tear line, the date, the seat, and a QR code.
- ✅ `BlessRsvp`: going, maybe, and not going, with counts and the faces of people who go.
- ✅ `BlessCountdownBanner`: a strip at the top with the time left to an event and a link.
- ✅ Fixed on the way: `BlessTooltip` renders its tip as a `span`, so a tooltip can sit in a paragraph. The SSR test found it with `BlessGlossary`.
- ✅ Budget: after the round, the whole library is 190.5 KB gz JS and 51.8 KB gz CSS, under the cap of 198 / 54. Phase 32 is done.

### Phase 33 — more charts, settings forms, marketing pages, and admin parts (2026-11-16)

Sixteen components, 286 → 302. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page.

- ✅ `BlessSlopeChart`: two columns, such as before and after, with a line for each item.
- ✅ `BlessBeeswarm`: each value as a dot on one axis, moved aside so the dots do not overlap.
- ✅ `BlessMarimekko`: bars whose width and height both show a share.
- ✅ `BlessPictogram`: a count as rows of icons, where one icon stands for a fixed number.
- ✅ `BlessConsentBanner`: a cookie consent bar with accept, reject, and a panel of categories, kept in the browser.
- ✅ `BlessNotificationPrefs`: a grid of events by channel, with a switch in each cell and switches for a whole row or column.
- ✅ `BlessAddressFields`: address fields whose order and names follow the country.
- ✅ `BlessPresetRange`: a date range with presets, such as the last 7 days, next to a calendar.
- ✅ `BlessTestimonials`: quotes with a name, a role, an avatar, and stars.
- ✅ `BlessFaqSearch`: questions and answers in folds, with a search that filters and opens them.
- ✅ `BlessComparisonTable`: features by plan, with checks, crosses, and values, and a header that stays at the top.
- ✅ `BlessNewsletterSignup`: an email field and a button, with checks, a success state, and a privacy line.
- ✅ `BlessPermissionMatrix`: roles by permissions as check boxes, in groups, with a role that cannot change.
- ✅ `BlessFeatureFlags`: flags with a switch, a note, the rollout share, and the environment.
- ✅ `BlessIncidentTimeline`: the updates of an incident with times, states, and the parts it affects.
- ✅ `BlessSystemStatus`: the parts of a service with their state, and one line for the whole service.
- ✅ Budget: after the round, the whole library is 200.6 KB gz JS and 54.4 KB gz CSS, over the old cap of 198 / 54. The cap is now 221 / 60, about 10% of room. Phase 33 is done.

### Phase 34 — more charts, design tools, teamwork, and learning (2026-11-16)

Sixteen components, 302 → 318. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page.

- ✅ `BlessRangeChart`: floating bars from a low to a high value for each row.
- ✅ `BlessChordDiagram`: groups around a circle, with ribbons for the flows between them.
- ✅ `BlessParallelCoordinates`: each item as a line across several axes.
- ✅ `BlessSmallMultiples`: a grid of small line charts on one scale.
- ✅ `BlessPaletteViewer`: the shades of each color with the value, a copy button, and the contrast on white and black.
- ✅ `BlessContrastChecker`: two colors in, the contrast ratio out, with the WCAG levels for text.
- ✅ `BlessIconPicker`: a grid of your icons with a search and arrow keys.
- ✅ `BlessTypeScale`: a specimen of the font sizes, with the size, the line height, and the token.
- ✅ `BlessStickyBoard`: sticky notes that you add, edit, color, and move, with the keyboard too.
- ✅ `BlessTaskList`: tasks with check boxes, an assignee, a due date, and subtasks.
- ✅ `BlessApprovalFlow`: the steps of a request, with approvers and their decisions.
- ✅ `BlessVersionHistory`: saved versions with the author and the time, and a restore button.
- ✅ `BlessQuiz`: questions with choices, a check after each answer with the reason, and a score.
- ✅ `BlessFlashcards`: cards that flip to show the answer, sorted by what the learner knows.
- ✅ `BlessLessonPath`: a path of lessons that are done, current, or locked.
- ✅ `BlessAchievements`: a grid of badges that are earned or locked, with the progress to each.
- ✅ Budget: after the round, the whole library is 211.7 KB gz JS and 57.2 KB gz CSS, under the cap of 221 / 60. Phase 34 is done.

### Site types (2026-11-16)

From Phase 35, each round takes its components from the "Not yet" lists of the [site types](https://ui.blessing.id/design/site-types/) page. That page sorts websites and apps into 18 groups by what people do on them. For each group, it lists the components and blocks that serve it and the parts that are missing. If a round adds one of those parts, move it from "Not yet" to "Today" and update the count in the overview table. Do this in the English page and in the Indonesian page (`apps/docs/id/design/site-types.md`).

After Phase 44 the first list was complete, so the page no longer has "Not yet" lists. It is a map of the groups and the parts that serve them. A new gap gets its own line again.

### Phase 35 — finance and commerce (2026-11-16)

Sixteen components, 318 → 334. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessBalanceCard`: the balance of an account, with the change over a period and the main actions.
- ✅ `BlessTransactionList`: payments in and out, grouped by day, with a category and a total for each day.
- ✅ `BlessPriceTicker`: prices that move across the screen, with the change of each, and a pause.
- ✅ `BlessOrderBook`: the bids and asks of a market, with depth bars and the spread.
- ✅ `BlessCurrencyConverter`: an amount in one currency and its value in another, with the rate and a swap.
- ✅ `BlessBudgetBars`: the money spent against the plan for each category, with what is left.
- ✅ `BlessPaymentSchedule`: the payments of a loan or a plan, with dates, the principal, and the interest.
- ✅ `BlessProductCard`: a product with an image, the name, the price, the rating, and an add button.
- ✅ `BlessPrice`: a price with the old price, the discount, and a unit price, in the format of the locale.
- ✅ `BlessCartDrawer`: the cart in a side panel, with quantities, the subtotal, and the checkout button.
- ✅ `BlessWishlistButton`: a heart that saves a product, with a count and a status message.
- ✅ `BlessFacetFilter`: filters for a catalog: checkboxes with counts, a price range, and clear buttons.
- ✅ `BlessStoreLocator`: a list of stores by distance, with opening hours and directions links.
- ✅ `BlessDeliveryPicker`: a day and a time window for delivery, with the fee of each window.
- ✅ `BlessOrderHistory`: past orders with the status, the items, and actions such as buy again.
- ✅ `BlessReturnRequest`: pick the items and the reason for a return, then see the refund.
- ✅ Budget: after the round, the whole library is 221.8 KB gz JS and 60.1 KB gz CSS, over the old cap of 221 / 60. The cap is now 244 / 66, about 10% of room. Phase 35 is done.

### Phase 36 — communication and social (2026-11-16)

Thirteen components, 334 → 347. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessConversationList`: conversations with the last message, the time, and the unread count.
- ✅ `BlessReadReceipt`: sent, delivered, and read marks for a message, with who read it.
- ✅ `BlessEmailView`: an email with the sender, the recipients, the body, and attachments.
- ✅ `BlessEmailComposer`: to, cc, and subject fields with recipient chips, and the body.
- ✅ `BlessCallScreen`: video tiles for each person, with mute, camera, share, and hang up.
- ✅ `BlessContactPicker`: search people and pick one or more, with recent contacts.
- ✅ `BlessPostComposer`: write a post with images, a poll, and a count of the characters left.
- ✅ `BlessStories`: rings of people with new stories, and a viewer with a timer for each story.
- ✅ `BlessFollowButton`: follow and unfollow, with the count of followers.
- ✅ `BlessTrendList`: topics that people talk about now, with the count of posts.
- ✅ `BlessReportDialog`: report a post or a person, with a reason and a note.
- ✅ `BlessGroupCard`: a group with a cover, the members, and a join button.
- ✅ `BlessForumTopics`: topics of a forum with replies, views, the last post, and pinned topics.
- ✅ Budget: after the round, the whole library is 230.5 KB gz JS and 62.7 KB gz CSS, under the cap of 244 / 66. Phase 36 is done.

### Phase 37 — health and connected devices (2026-11-16)

Twelve components, 347 → 359. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessVitalsPanel`: heart rate, blood pressure, and other readings with the normal range.
- ✅ `BlessMedicationSchedule`: the doses of each medicine for the day, which you mark as taken.
- ✅ `BlessWorkoutLog`: sets of an exercise with weight and repetitions, and the last session.
- ✅ `BlessSleepChart`: the stages of sleep across a night.
- ✅ `BlessBodyMap`: a body outline where a person points to the place of pain.
- ✅ `BlessAppointmentCard`: an appointment with the doctor, the place, the time, and actions.
- ✅ `BlessDeviceTile`: a device with its state, a switch, and the main reading.
- ✅ `BlessThermostat`: a dial that sets the target temperature and shows the current one.
- ✅ `BlessFloorPlan`: the rooms of a home with the devices in each room.
- ✅ `BlessSceneButtons`: buttons that set many devices at once, such as Night or Away.
- ✅ `BlessBatteryLevel`: the charge of a battery, with charging and low states.
- ✅ `BlessRuleBuilder`: an automation rule: when something happens, if a condition holds, then do an action.
- ✅ Budget: after the round, the whole library is 238.2 KB gz JS and 64.7 KB gz CSS, under the cap of 244 / 66. Phase 37 is done.

### Phase 38 — content and media (2026-11-16)

Thirteen components, 359 → 372. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessArticleHeader`: the title, the author, the date, the reading time, and the topic of an article.
- ✅ `BlessShareBar`: share a page through the Web Share API, with copy link as a fallback.
- ✅ `BlessRelatedArticles`: articles on the same topic, with an image and the reading time.
- ✅ `BlessFigure`: an image with a caption and a credit.
- ✅ `BlessPullQuote`: a big quote from the text, with the speaker.
- ✅ `BlessLiveBlog`: timed updates that arrive while the reader reads, with a new-updates button.
- ✅ `BlessPaywall`: the end of a free preview, with the plans and a sign-in link.
- ✅ `BlessPosterRow`: a row of posters that scrolls, with arrow buttons and the keyboard.
- ✅ `BlessEpisodeList`: the episodes of a season with the length, a summary, and the progress.
- ✅ `BlessPlayQueue`: the next tracks in order, which you can change and clear.
- ✅ `BlessMiniPlayer`: a small player that stays on the screen, with the track and the controls.
- ✅ `BlessLyrics`: the lines of a song that follow the playback.
- ✅ `BlessContinueWatching`: items with the place where you stopped, and a remove button.
- ✅ Budget: after the round, the whole library is 244.2 KB gz JS and 67.5 KB gz CSS, over the old cap of 244 / 66. The cap is now 269 / 74, about 10% of room. Phase 38 is done.

### Phase 39 — ERP and business software (2026-11-16)

Fourteen components, 372 → 386. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessRecordHeader`: the top of a record page: the name, the status, key facts, and the main actions.
- ✅ `BlessCsvImport`: read a CSV file, match its columns to your fields, and check the rows before the import.
- ✅ `BlessAuditLog`: who changed what and when, with the old and the new value.
- ✅ `BlessInvoice`: an invoice with the parties, the lines, the tax, the totals, and the payment state.
- ✅ `BlessTicketView`: a help desk ticket with the customer, the messages, the state, and a reply box.
- ✅ `BlessSlaTimer`: the time left to answer or to solve a ticket, with a warning and a breach state.
- ✅ `BlessLineItemEditor`: rows of products with quantity, unit, price, discount, and tax, and the totals.
- ✅ `BlessJournalEntry`: debit and credit lines that must balance before the entry can be saved.
- ✅ `BlessStockLevels`: stock for each item and place, with a reorder point and a low state.
- ✅ `BlessBillOfMaterials`: a tree of parts with quantities, and the total for one or more units.
- ✅ `BlessSkuField`: a field for a barcode or a SKU that takes a scanner and checks the code.
- ✅ `BlessUnitConverter`: an amount in one unit of measure and its value in another, such as boxes and pieces.
- ✅ `BlessDocumentStatus`: the states of a document, such as draft, approved, sent, and paid, with the next step.
- ✅ `BlessPayslip`: the pay of a period with earnings, deductions, and the net pay.
- ✅ Budget: after the round, the whole library is 255.6 KB gz JS and 70.7 KB gz CSS, under the cap of 269 / 74. Phase 39 is done.

### Phase 40 — operations: shop floor and warehouse (2026-11-16)

Ten components, 386 → 396. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessWorkOrderCard`: a work order with the product, the quantity, the due time, and the state.
- ✅ `BlessProductionCounter`: good and scrap pieces against the target, with big buttons for a station.
- ✅ `BlessMachineBoard`: the machines of a line with their state and how long they are in it.
- ✅ `BlessOeeGauge`: overall equipment effectiveness: availability × performance × quality.
- ✅ `BlessDowntimePicker`: the reason for a stop, with big touch buttons.
- ✅ `BlessWorkInstructions`: the steps of a job with a picture for each step.
- ✅ `BlessQualityCheck`: pass or fail checks and measured values against their limits.
- ✅ `BlessControlChart`: measured values over time with the center line and the control limits (SPC).
- ✅ `BlessShiftHandover`: notes from one shift to the next, with open issues.
- ✅ `BlessPickingList`: the items to pick in a warehouse, with the place and a scan to confirm.
- ✅ Budget: after the round, the whole library is 263.0 KB gz JS and 73.0 KB gz CSS, under the cap of 269 / 74. Phase 40 is done.

### Phase 41 — productivity and education (2026-11-17)

Eleven components, 396 → 407. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessMarginComments`: the blocks of a document with their comments in the margin next to them.
- ✅ `BlessShareAccess`: the people who can open a file, their access level, and the access for a link.
- ✅ `BlessMindMap`: a central idea with its branches on two sides, drawn in SVG.
- ✅ `BlessTimeTracker`: a timer for the current task and a list of time entries with a total for each day.
- ✅ `BlessRoomBooking`: the rooms and the hours of one day, with the booked times and a free time to pick.
- ✅ `BlessFileBrowser`: the files and folders of one folder as a grid or a list, with a path to go back.
- ✅ `BlessCourseCard`: a course with the picture, the teacher, the number of lessons, the level, and the progress.
- ✅ `BlessGradebook`: the scores of each student for each assignment, with averages and missing work.
- ✅ `BlessAssignment`: an assignment with the instructions, the due date, a submission, and the grade.
- ✅ `BlessCertificate`: a certificate of completion that prints on one page.
- ✅ `BlessLessonVideo`: a lesson video with notes at points in time that take you back to that point.
- ✅ Budget: after the round, the whole library is 272.4 KB gz JS and 75.6 KB gz CSS. It went over 269 / 74, so the cap rose about 10% to 296 / 82. Phase 41 is done.

### Phase 42 — developer tools and utilities (2026-11-17)

Ten components, 407 → 417. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessTerminal`: the output of a shell with a prompt, a history of commands, and colors for errors.
- ✅ `BlessApiEndpoint`: one endpoint of an API with the method, the path, the parameters, and the responses.
- ✅ `BlessDeployList`: the deploys of a project with the state, the commit, the time, and a rollback.
- ✅ `BlessCommitList`: the commits of a branch by day, with the author, the short hash, and the changes.
- ✅ `BlessRequestInspector`: one HTTP request and its response, with the headers and the bodies.
- ✅ `BlessMapPins`: a map from web map tiles with pins that you can select, zoom, and drag.
- ✅ `BlessRouteSteps`: the turns of a route with a direction, the distance, and the time.
- ✅ `BlessWeatherForecast`: the weather now and for the next days, with the high, the low, and the rain.
- ✅ `BlessMeasureConverter`: an amount in one unit of length, mass, volume, or temperature in another.
- ✅ `BlessPlaceSearch`: a search for places with results that show the address and the distance.
- ✅ Budget: after the round, the whole library is 281.5 KB gz JS and 78.0 KB gz CSS, under the cap of 296 / 82. Phase 42 is done.

### Phase 43 — search and government services (2026-11-17)

Nine components, 417 → 426. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessSearchResult`: one result with the title, the address, and a snippet with the search words marked.
- ✅ `BlessSearchResults`: a results page with the count, the sort, the facets, the results, and the pages.
- ✅ `BlessAzIndex`: a list in groups by first letter, with a bar of letters to jump.
- ✅ `BlessKnowledgeArticle`: a help article with contents, the date of the last change, and a question if it helped.
- ✅ `BlessSavedForm`: a long form that saves a draft in the browser and offers to go on with it later.
- ✅ `BlessCheckAnswers`: the answers of a form in groups with a change link for each, and a statement to agree to before you send.
- ✅ `BlessApplicationStatus`: the reference, the steps of a request with their dates, and what happens next.
- ✅ `BlessEligibilityCheck`: questions one at a time that lead to a result, with a way back.
- ✅ `BlessDocumentChecklist`: the documents that a request needs, with an upload and a state for each.
- ✅ Budget: after the round, the whole library is 287.6 KB gz JS and 80.2 KB gz CSS, under the cap of 296 / 82. Phase 43 is done.

### Phase 44 — marketing and AI assistants (2026-11-17)

Eleven components, 426 → 437. Each uses native platform APIs only: the library adds no dependency. Each needs tests, a docs page with a live example, a README row, words in `labelsId`, and a pass of `src/classes.test.ts`. If a component uses a known method or names another party, credit it on the credits page. When a component lands, move its part from "Not yet" to "Today" on the site types page, in both languages.

- ✅ `BlessLogoCloud`: the logos of customers or partners in a calm grid, in one color.
- ✅ `BlessFeatureGrid`: the features of a product with an icon, a title, and a short text each.
- ✅ `BlessTeamGrid`: the people of a team with a photo, the name, the role, and links.
- ✅ `BlessContactForm`: a contact form with the name, the email, the topic, the message, and a clear result.
- ✅ `BlessPortfolioGrid`: work in a grid with filter buttons by kind.
- ✅ `BlessArtifactPanel`: a side panel for a document that the model writes, with versions, a copy, and a download.
- ✅ `BlessContextChips`: the files and pages that go with a message, as chips that you can remove.
- ✅ `BlessRunTrace`: the steps of an agent run with tools, inputs, outputs, and times.
- ✅ `BlessPromptLibrary`: saved prompts with a search, tags, and fill-in fields.
- ✅ `BlessAnswerCompare`: two answers side by side with a vote for the better one.
- ✅ `BlessTokenCost`: the tokens of a request and what they cost.
- ✅ Budget: after the round, the whole library is 294.0 KB gz JS and 82.4 KB gz CSS. The CSS went over 82, so the cap rose about 10% to 326 / 90. Phase 44 is done, and every part on the site types page is now a component.

### Phase 45 — motion, three layers like the show (2026-11-17)

The user chose the three layers from the motion study, with Saekano as the reference. Calm motion stays for people who want less. Reduced motion turns everything off. The motion uses CSS keyframes and tokens only: the library adds no dependency.

- ✅ Tokens: `--bless-ease-soft`, `--bless-ease-snap`, `--bless-ease-pop`, `--bless-duration-enter`, `--bless-duration-voice`, `--bless-duration-flair`, `--bless-rise`, `--bless-focus-blur`, `--bless-stagger`, `--bless-wipe`, `--bless-flair`. Reduced motion sets every duration to `0s`.
- ✅ Shared keyframes in `tokens.css`: `bless-enter` (base), `bless-voice` (voice), `bless-pop` and `bless-shake` (flair). They animate `translate`, `scale`, `filter`, and `clip-path`, so the lean keeps working.
- ✅ Calm: `data-motion="calm"` on any container. Fade in 140 ms, no travel, no blur, no flair.
- ✅ Flair: `data-flair` on any container. Chosen things pop, invalid fields shake.
- ✅ Base layer on the overlays: Popover (and HoverCard, ConfirmPopup, NotificationInbox through it), DropdownMenu (and ContextMenu), NavigationMenu, Combobox, DatePicker, Mention, Alert, Banner, ConsentBanner, SelectionToolbar, Sheet easing.
- ✅ Voice layer: Modal (and AlertDialog, Command, Lightbox through it), Toaster, Tooltip, Tour, Coachmark.
- ✅ Docs: the motion guide in English and Indonesian, the rules in the conventions and the story, and the credits.
- ✅ Budget and checks: the whole library is 294.0 KB gz JS and 82.8 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium sweep is clean on 507 pages, and the interaction tests pass. The foundation of Phase 45 is done.
- ✅ Phase 46: lists and data. The `bless-stagger` class on the lists of 38 components: feeds, timelines, results, inboxes, and grids of cards. OrderList is left out, because it reorders. The bars of BarChart, Histogram, Pareto, and WaterfallChart grow one after another, ScatterChart dots pop, LineChart and Sparkline lines draw, and the DonutChart ring opens. New tokens: `--bless-duration-draw`, `--bless-grow`, `--bless-draw`. New keyframes: `bless-grow`, `bless-draw`. DataTable rows do not stagger yet: a sort moves the rows, and a moved row would replay its arrival. Budget and checks: 294.3 KB gz JS and 83.2 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium sweep is clean on 507 pages, and the interaction tests pass.
- ✅ Phase 47: forms and controls. Tab panels, Stepper steps, and open Collapsible content (so Accordion too) use the base layer. The Stepper panel stays mounted, so it replays its CSS animation through `getAnimations()`. Error messages in 12 components rise in with the snap ease. Switch, Checkbox, and Radio snap. Progress and CircularProgress fill over `--bless-duration-draw` with the soft ease. Budget and checks: 294.3 KB gz JS and 83.4 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium sweep is clean on 507 pages, and the interaction tests pass.
- ✅ Phase 48: chat and AI. Message bubbles and TypingIndicator use the voice layer. ToolCall, Reasoning, ArtifactPanel, and the MessageFeedback form use the base layer, and so does the open content of ToolCall and Reasoning. AgentPlan steps, Suggestions, and Thread comments stagger. Typed text needed no new code: StreamingText already types at `pace` letters a second and skips it under reduced motion, so the guide points to it. Budget and checks: 294.3 KB gz JS and 83.4 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium sweep is clean on 507 pages, and the interaction tests pass.
- ✅ Phase 49: the remaining components. Bars grow in Funnel, BulletChart, BudgetBars, QuotaUsage, BatteryLevel, Gantt, OeeGauge, and the linear Gauge (from the start edge, mirrored in RTL), and in UptimeBar, Marimekko, and Waveform. RadialBar, RoseChart, Sunburst, ChordDiagram, Venn, Gauge, and OeeGauge open from their middle. The Radar area grows from the center. The ControlChart line draws. Waffle, Heatmap, HeatmapCalendar, Treemap, Sankey, SleepChart, Pyramid, and MeterGroup rise in. 18 more collections stagger, including four tables by their `tbody`. 50 content components (cards, panels, receipts, results, forms in a card) rise in, and so do ShortcutSheet, MindMap, OrgChart, and NodeGraph. Controls, fields, layout, text, editors, canvases, calendars, and work tables stay still on purpose: they move only when someone engages them. PlayQueue, Kanban, OrderList, PickList, and Sortable do not stagger, because they reorder. Budget and checks: 294.4 KB gz JS and 84.7 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium sweep is clean on 507 pages, and the interaction tests pass. The motion plan of Phases 45 to 49 is done.
- ✅ Phase 50: lists that reorder. DataTable, Kanban, Sortable (and so PlayQueue), and OrderList render their list through `<TransitionGroup>` with the global classes `bless-appear` (stagger on the first load), `bless-arrive` (a new item rises), and `bless-move` (a moved item slides, FLIP through Vue). A moved item does not replay its arrival. The slide needs a `rowKey`. PickList moves items between two Listbox controls, which stay still. The tests render `<TransitionGroup>` as its real tag through a stub in `src/test/setup.ts`, because jsdom never ends a transition. Each list removes a leaving item at once (`@leave` calls `done`), because an item with its own hover transition would stay in the old list for 300 ms. Budget and checks: 294.7 KB gz JS and 84.8 KB gz CSS, under the cap of 326 / 90. Axe is clean on 447 pages in both themes, reduced motion is calm on 431 pages, the Chromium and Firefox sweeps are clean on 507 pages, and the interaction tests pass.

### Phase 51 — the docs site as a brochure (2026-11-18)

The user chose direction A from the brochure study (chapters like a light novel) with the eyecatch bands of direction B. The motion uses the library tokens, so calm motion and reduced motion work on the whole site.

- ✅ Home page, `/` and `/id/`: `HomeBrochure.vue` with a prologue, three eyecatch bands, three chapters (live parts, the motion stage, the numbers and the blocks), and a next-episode epilogue. Each chapter arrives when it scrolls into view. The component count comes from the sidebar list, so it cannot go stale. Axe is clean in both themes, and there is no sideways scroll at 390 px.
- ✅ Landing pages: `/blocks/`, `/guide/` (new, EN and ID), and `/design/` open with an `Eyecatch` band as their h1, a volume number, and a `ChapterCards` grid that staggers in when it scrolls into view. The home page uses the same `Eyecatch`.
- ✅ Leaf pages: `PageStrip` puts a slim eyecatch over the title with the volume, or the component group and number. Demos arrive with the base layer and the current sidebar item leans, and the content wiped in on a page change (View Transitions API; removed in Phase 57, see there).
- ✅ A calm-motion switch in the nav and in the phone menu. It sets `data-motion="calm"` on `<html>`, and a head script restores it before the first paint.

### Phase 52 — API audit (2026-11-18)

A script read the props, models, events, and slots of every `.vue` file and grouped them by name to find drift. The user chose four groups of fixes. Each fix that breaks the API is in CHANGELOG under Breaking.

- ✅ Exports and docs agree at 437. BlessMenuList is internal now. BlessOrgChartNode and BlessTreeItem leave the docs list, and BlessFootnoteRef joins it. `blessComponents()` skips the internal parts, so the Nuxt module and the resolver register only public components. A test keeps `internalComponents` in step with `src/index.ts`.
- ✅ Every built-in word is in `labels`. 33 components lose their single `xxxLabel` props (and Attachment its `errorText`), DataTable and PickList move theirs into `labels`, and the Indonesian pack covers all of them. Names from the data stay props: `xLabel`, `yLabel`, `actionLabel`, `discountLabel`, `dataLabel`.
- ✅ Corners are logical: `top-end`, `top-start`, `bottom-end`, `bottom-start` on Indicator, Watermark, ScrollTop, Toaster, and the Section watermark. The Indicator badge and the speed dial follow the reading direction.
- ✅ Small renames: MessageScroller emits `reachTop` and `atBottom`, RecordHeader takes `color` (`text` in place of `neutral`), and Inplace takes `dismissible`.
- ✅ The light code theme of the docs is GitHub light high-contrast, because github-light failed 4.5:1 on the surface.
- ✅ (follow-up) The end events `done` and `complete` are `finish`, as the conventions say. `close` and `dismiss` stay, because they mean different things, and the conventions say which is which. `noAdd` is `addable` and `noRegenerate` is `regenerable`, both on by default.
- ✅ (follow-up) The Nuxt module takes `blessingUi: { components: false }`.
- Not changed: a `label` prop with an English default (Banner "Announcement", Splash "Welcome") stays a prop, as the conventions say.

### Phase 53 — CSS anchor positioning (2026-11-19)

The user chose all eight floating parts, with the arrows in CSS. `useFloating` now returns a `style` to bind. Where the browser has CSS anchor positioning, `style` names the anchor and sets `position-area` and `position-try-fallbacks`, so CSS places and flips the panel with no scroll or resize listeners. Elsewhere, and for a virtual anchor (the context menu) or a `boundary`, the JS path is as before.

- ✅ `useFloating` CSS path: `anchor-name` on the anchor (any earlier name comes back after), `position-area` from the placement, flips with `flip-block` and `flip-inline`, and the offset as a margin.
- ✅ Combobox, DatePicker, Mention, NavigationMenu, DropdownMenu, and Tour bind `style`.
- ✅ Tooltip and Popover: `anchor()` cannot reach the trigger from inside the panel, so the arrow keeps its side classes. The panel is `container-type: anchored`, and an `@container anchored(fallback: …)` rule moves the arrow or the accent edge when CSS flips the panel. JS measures the arrow's place along the edge when the panel opens. The `@container anchored(…)` rules are added at run time by `adoptCss` (a constructed stylesheet), because Lightning CSS 1.33, the CSS minifier of Vite 8, fails the whole build of an app on them. The consumer check caught this. A part with an arrow or an accent edge (`arrow` or the new `facing` option) uses CSS only where `container-type: anchored` works too. Chromium 158 has it. Firefox 159 does not, so there Tooltip and Popover stay on JS.
- ✅ Checked in Chromium and Firefox: the panels sit next to their trigger, flip above at the bottom of the viewport, and the arrow and the accent edge face the trigger after a flip. The interaction tests pass in both.

- **Chart**: no bundled lib. Phase 11 ✅: `--bless-color-chart-{1..5}` (≥3:1 both themes) + `BlessChart` frame that maps them onto Unovis `--vis-*` vars. Unovis is the documented pairing, installed by the consumer.
- **Sonner / Radix / cmdk ports**: behaviors re-implemented minimally, not wrapped.

### Phase 54 — design pages review (2026-11-19)

The user asked for a review of the design pages, section by section, and chose all the proposed changes. Each change is in English and Indonesian.

- ✅ Design language: a Motion section that ties the three layers to the series and to care over spectacle, and chapter cards to the other design pages.
- ✅ Brand: the eyecatch is the sixth element.
- ✅ Story: CSS anchor positioning joins the platform list, and the docs as a light novel joins what we added.
- ✅ Site types: the first list is complete, so the 18 "Not yet" lines and the "Not yet" column go. The intro says that the page is now a map.
- ✅ The calm switch in the docs nav has a tooltip. This found a Tooltip bug: the text did not wrap under a parent with `white-space: nowrap`.

### Phase 55 — richer blocks (2026-11-19)

The user chose both: new blocks for the site-type groups that have no block, three per round, then a round that deepens the 16 blocks that exist. Each new block has a mock `api.ts`, works in every palette, in dark mode, and on a phone, and goes on the site types page in both languages.

- ✅ Round 1: Community (group 3, social), Project (group 6, productivity), Bank (group 8, finance).
- ✅ Round 2: Course (group 9, education), Health (group 10), Trip (group 12, utilities). The blocks found two library bugs. SleepChart and ControlChart did not shrink in a grid. Five components with a scroll box let their hidden screen-reader text out, so the page scrolled sideways.
- ✅ Round 3: Help center (group 13, search), Smart home (group 17, connected devices), Station (group 18, operations). Every site-type group now has a block.
- ✅ Round 4: the blocks are in `tsconfig.json`, so `vue-tsc` checks them, and it found one error in data-page. The sidebar has six groups in place of two: Official site, Accounts and admin, People and messages, Work, Money, and Everyday. Every card on the Blocks page has a preview (`node docs/scripts/shots.mjs blocks`). Dashboard, Chat, Settings, and Onboarding get a mock `api.ts`. Dashboard loads again for a 7-day or 30-day period and shows skeletons while it loads, and Inbox says so when it is empty. The static official-site blocks keep their arrays, as the block contract says.
- ✅ The flows of the round scripts moved into `e2e/blocks.mjs`. `pnpm e2e` and the Chromium and Firefox jobs of CI run it.

### Phase 56 — copy-in command for blocks (2026-11-19)

- ✅ `npx blessing-ui add <block...> [--dir] [--force]` and `npx blessing-ui list`, in `bin/blessing-ui.mjs` with `node:fs` only. `scripts/postbuild.mjs` copies the blocks (without `meta.ts`) and `blocks.json` to `dist/blocks/`. The command brings the sibling blocks that a block imports, keeps a folder that exists, and names packages beyond `vue` and `blessing-ui` (Dashboard needs `@unovis/vue`). Tested in `src/cli.test.ts` and from a packed tarball. The block pages and the generator say to run it.

### Phase 57 — theme maker (2026-11-20)

- ✅ `docs/guide/theme-maker` and its Indonesian page: one petal color and a name give the CSS of a custom palette. `docs/.vitepress/theme/palette.ts` darkens the petal until it meets each part of the accent contract (white on `accent`, `accent-text` on both grays in each theme, `chart-1` at 3:1), and tints it for `accent-soft` and `accent-2`. The six built-in petals come out within one or two shades of `tokens.css`. The preview reuses the PaletteRetint demo. The Palettes page links to it. Grays, type, and geometry stay out of scope.
- ✅ The Guide page has a Theme maker card. The Eyecatch of a page opener (level 1) plays from the first paint, so it does not show, blank, and replay.
- ✅ The page-change wipe of Phase 51 is gone: on a real screen it read as a flicker (the content went blank, then faded in, and the root cross-fade overlapped the old and the new sidebar). A page change swaps at once. What is in view when a page opens (the Eyecatch, the cards, the page strip, the demos) shows at once too, because an entrance on arrival also read as a flicker. A band or a card grid further down still plays when it scrolls into view.
- ✅ Firefox blanked the page text for about 100ms on a first visit to a page with a symbol or Japanese text, while a late `unicode-range` font file loaded. The docs warm Roboto's `symbols` subset when idle and do not load Noto Sans JP (Japanese uses the system fonts in the stack). The fonts guide says why.

### Phase 58 — Components as Volume 02 (2026-11-20)

- ✅ `docs/components/index.md`: an Eyecatch "Volume 02 · the catalog", then each group as a heading with its count and a card per component (sidebar order). The top-bar link (both languages) opens it, and the components sidebar has an Overview item. The volumes follow the top bar: Guide 01, Components 02, Blocks 03, Design 04, in the Eyecatches and in `PageStrip`. The strip on a component page reads "Volume 02 · group · number". English only, like the blocks. Axe checks the catalog and the blocks index as whole pages. The motion and visual tests skip `index.md`. Axe on the blocks index found the link in a tip box at 3.4–3.7:1, so `--vp-c-tip-1` uses `info-text` now.
- ✅ `e2e/axe.mjs` checks the home pages and every guide and design page in both languages as whole pages, not only component demos and block frames: 500 pages × 2 themes. It found 44 contrast misses, from two causes: Shiki's comment gray, and the gray box under inline code in a link. Both are fixed in `custom.css`.

### Phase 59 — site header and footer blocks (2026-11-22)

- ✅ `header` and `footer` blocks in a new sidebar group, Site frame. Like shadcn/ui, they are copy-in blocks, not components, because every site header looks different. `BlessLayout` keeps its `header` and `footer` slots. The header has a wordmark, `BlessNavigationMenu` with one dropdown, `BlessThemeToggle`, and a sign-in button. Under 720px, the links move into a `BlessSheet` behind a menu button. The footer has a newsletter signup with a mock `api.ts`, three link columns, and a fine-print row.

### Phase 60 — shop and marketing blocks (2026-11-22)

- ✅ The component list is wider than other libraries, but the blocks were few: Commerce had 25 components and only the Pricing block. This round adds the three blocks that most block catalogs have and we did not. Checkout (group Shop): address, delivery time, and card in `BlessSteps`, with the order summary and a discount code next to them. Each step names what is missing, and the mock bank declines one test card. Product page (group Shop): photos with a lightbox, variants with sold-out values from the stock, quantity, Add to cart with a toast, tabs with reviews that filter by stars, and related products. Landing page (group Marketing): hero, logos, features, numbers, quotes, FAQ, and a closing call to action. `e2e/blocks.mjs` has a flow for Checkout and for Product page.

### Phase 61 — profile, file manager, and booking blocks (2026-11-22)

- ✅ The second round from the same list. Profile (People and messages): `BlessProfileCard`, a year of posts in `BlessHeatmapCalendar` that opens at the newest week, and tabs for works, activity, and badges. Follow changes the count at once and undoes it when the server refuses, for example offline. File manager (Work): `BlessFileBrowser` with the folder path, a search in the folder, upload in a modal, the storage used, and a details panel with rename (the name must be new in its folder) and delete (a folder takes its contents). Booking (Everyday): a service, a day (closed on Sundays and past days), and a free time, then the details in `BlessForm`. If someone took the time first, the block goes back to the times and says so. `e2e/blocks.mjs` has a flow for each.

### Phase 62 — billing, search results, and orders blocks (2026-11-22)

- ✅ The third round from the same list. Billing (Money): the plan, the usage in `BlessQuotaUsage`, the card, and the invoices in `BlessTable`. An invoice opens in a sheet with `BlessInvoice` and a pay button. An overdue invoice shows at the top. A smaller plan that cannot hold the seats or the files says what to remove first. A cancel can be undone until the last day. Search results (Work): a help center search with popular searches, `BlessSearchResults` with filter counts, sort, and pages, and a better spelling by edit distance. A slow answer to an old search does not replace a newer one. Orders (Shop): `BlessOrderHistory`, and an order opens by its link in a sheet with `BlessShipmentTracker`. An order can be cancelled before it ships, and items can be returned within 30 days of delivery with `BlessReturnRequest`. `e2e/blocks.mjs` has a flow for each.

### Phase 63 — link, grid, and language switcher (2026-11-22)

- [x] `BlessLink`: a text link that is always underlined. Props: `href`, `external` (new tab, an arrow, and hidden words), `muted`. In-app paths go through the provided router link.
- [x] `BlessGrid`: responsive columns. Props: `columns` (the most), `min` (the narrowest), `gap`, `align`, `as`. Each column is `minmax(0, 1fr)`.
- [x] `BlessLanguageSwitcher`: pick the language. A native `<select>`, or with `href(code)` a list of links with `aria-current` and `hreflang`. Each name is in its own language and has its own `lang`.
- ✅ The blocks use them. Footer: `BlessLanguageSwitcher`, `BlessLink`, and `BlessGrid` (three, two, then one column). Sign in: `BlessLink` in place of accent-colored links. Billing, Checkout, Dashboard, Landing page, Pricing, and Settings: `BlessGrid` in place of their own grid CSS.

### Phase 64 — assistant, developers, and calendar blocks (2026-11-22)

- ✅ A round from the components that no block used (311 of 442). Assistant (Work): `BlessChatHistory`, `BlessModelPicker`, and a reply that streams as events into `BlessReasoning`, `BlessAgentPlan`, `BlessToolCall`, `BlessStreamingText`, and `BlessSources`. Stop ends the reply and marks what did not finish as skipped. `BlessMessageFeedback` rates, copies, and tries again. Developers (Accounts and admin): API keys in `BlessApiKeyField`, shown in full only once, a webhook that needs a public https address, `BlessWebhookLog` that sends a failed delivery again, and `BlessAuditLog` with each change. The code samples read the key from the environment. Calendar (Everyday): `BlessEventCalendar` with events that repeat by `BlessRecurrencePicker` rules, seen in a zone from `BlessTimezonePicker`. Each event keeps its own zone, so a clock change does not move it. A new event says what it overlaps, and `BlessRsvp` answers. `e2e/blocks.mjs` has a flow for each.

### Phase 65 — status page, podcast, and warehouse blocks (2026-11-22)

- ✅ A round from the components that no block used (288 of 441). Status page (Work): `BlessSystemStatus` takes the state of each part from its open incidents, `BlessUptimeBar` shows 30 days for each part with the uptime percent, and `BlessIncidentTimeline` shows the open and the past incidents. Refresh moves the open incident on, and people subscribe by email. Podcast (Everyday): `BlessAudioPlayer`, `BlessChapterList`, `BlessTranscript`, and `BlessEpisodeList`, with the transcript and the chapters as WebVTT. Each episode starts where you stopped. Warehouse (Shop): `BlessStockLevels`, `BlessPickingList` for each paid order, and `BlessSkuField` for deliveries by barcode. A shipped order takes its items off the stock, and the low items go to the supplier. The player got `v-model:time` and `v-model:playing` for this. `e2e/blocks.mjs` has a flow for each.

### Phase 66 — study, support desk, and find a time blocks (2026-11-22)

- ✅ A round from the components that no block used (288 of 441). Study (Everyday): `BlessFlashcards` with Leitner boxes, `BlessStat`, and `BlessMeterGroup` for the cards in each box. Only the first try of a day moves a card. Support desk (Work): a queue by the nearest deadline, `BlessTicketView`, and two `BlessSlaTimer`s. The limits count open hours only, so a weekend ticket starts on Monday. Find a time (Work): `BlessAvailabilityGrid` for your free times, `BlessHeatmap` for everyone, and the best times for the meeting length. The Inbox block now reads in `BlessEmailView` and replies in `BlessEmailComposer`, in place of a second mail block. Flashcards got the `answer` event and a reset for new cards, and the composer now shows Cc that a draft brings. `e2e/blocks.mjs` has a flow for each.

### Phase 67 — tickets, article, and timesheet blocks (2026-11-22)

- ✅ A round from the components that no block used (269 of 441). Tickets (Shop): `BlessCountdownBanner`, `BlessSeatPicker` with a "best seats" search (front row first, then nearest the middle, never across an aisle), a hold that can lose a seat, and `BlessTicket` for each paid seat. The QR code stays out, because it needs an encoder from outside. Article (Marketing): `BlessArticleHeader`, `BlessReadingProgress`, `BlessToc`, `BlessPullQuote`, `BlessFootnoteRef` with `BlessFootnotes`, `BlessShareBar`, and `BlessRelatedArticles`. Notes are inline `[^text]`, numbered in the order that they first show. Timesheet (Work): `BlessTimeTracker`, `BlessBarChart` of normal and overtime hours, `BlessApprovalFlow`, and `BlessPayslip`, with overtime by PP 35/2021. `e2e/blocks.mjs` has a flow for each.

### Phase 68 — state copied from props (2026-11-22)

- ✅ A hunt for the bug that the blocks found twice: state that setup copies from a prop or a model once, so data that loads later does not show. Of 22 copies, 6 were bugs and are fixed with a test each: `BlessContactForm`, `BlessEligibilityCheck`, `BlessPaywall`, `BlessPlaceSearch`, `BlessTimeTracker`, and `BlessLiveBlog`. Each fix follows one rule: if the current choice is no longer valid, go back to the default. The rest are watched already, or are starting values on purpose (`facing`, `defaultExpanded`, `month`, and the `id` of `BlessField`, which now says that it is read once). `src/props-copy.test.ts` lists each copy with its reason, so a new copy fails until someone looks at it. A second pass looked inside functions and mount hooks: `useScrollSpy` read its targets once, so `BlessToc` with `items` that load late did not follow the page. It now takes a ref or a getter.

### Phase 69 — fast checks for each change (2026-11-22)

- ✅ `pnpm e2e:changed` checks only the pages that the changes reach, in about a minute instead of about 20. `e2e/affected.mjs` maps each changed file to its docs pages and to the blocks that use it, and `E2E_ONLY` (in `e2e/only.mjs`) limits the sweep, axe, and the block suite to them. A change to tokens, global CSS, the barrel, or the config checks every page. The block suite loads each block once for each width, switches the theme in place, and waits for the motion to end, not for a fixed time. The full suites run in CI on each push.

### Order

5 → 6 → 7. Inside each phase, build order = list order. Every component: tests (grouped per area in `src/components/*.test.ts`), a docs page with a live example, a README row, checkbox flipped.

## 4. API conventions

- Component prefix `Bless`, file `packages/svelte/src/components/BlessButton.svelte`, class prefix `bless-`.
- Each component declares a `Bless<Name>Props` interface in `<script module>` and reads it with `$props()`. Color and size props accept **token keys**, not raw values.
- Open and selected state use `$bindable()` props, so the consumer writes `bind:open` or `bind:value`.
- Events are callback props with lowercase names, for example `onclose` and `onselect`.
- Content goes in snippets. The default is `children`. Named snippets such as `prefix` and `suffix` hold icons.
- No global plugin: tree-shakable named exports from `packages/svelte/src/index.ts`. A link renders an `a` element. `provideLink` sets a custom link component.
- Each component imports its own stylesheet from `@blessing-ui/core/styles/components/`. There is no component-scoped `<style>`.
- Shared reactive logic is in runes (`packages/svelte/src/runes/*.svelte.ts`). A rune takes a getter, such as `() => el`, and returns an object with getter properties.

## 5. Repo layout

```
blessing-ui/
  packages/
    core/               tokens.css, component CSS, locales, framework-free helpers
    svelte/             the blessing-ui package: src/components/ (components and primitives), src/runes/, CLI in bin/
    vue/                @blessing-ui/vue 0.14, frozen: src/, the Vue blocks in blocks/, and the SSR test demos in demos/
  apps/docs/            VitePress site: guide/, components/, demos/*.svelte, blocks/, .vitepress/
  e2e/                  Playwright sweep, axe, motion, blocks, interaction, and consumer checks
```

Tooling: Vite with vite-plugin-svelte, svelte-package, svelte-check, Vitest, and Svelte Testing Library. There is no Storybook. The VitePress site is both the dev playground and the documentation (`apps/docs`). CI builds it and deploys it after the e2e browsers pass on main.

## 6. Non-goals

- Tailwind preset, SSR-specific code, icon set: not needed for v0.x. (RTL: done.) (Dark mode: done, Phase 8.) (Form controls were a v0 non-goal, now Phase 5.)
- Copying saenai.tv assets (logo, art, `main_bg.png`) or CSS/JS.

## 7. Open questions

- ✅ **Design language (implemented, 2026-09-26):** the six philosophical threads of the series are the design rules. The rules are lean on attention, color means chosen, fuse when grouped, overflow once, write on the page, and care over spectacle. The language has one square plate everywhere, and the leaning-flower mark. Docs: the Design section (`docs/design/`). Build record in [DESIGN-LANGUAGE.md](./DESIGN-LANGUAGE.md).

- ~~`ponytail:` ceilings~~ all lifted ✅: Tree arrow-key navigation, VirtualScroller `dynamic` (measured heights), DataTable / useDataTable `server` mode (`state` event, `total`), useFloating `boundary` + `arrow` (Tooltip always, Popover opt-in).
- ~~Straight / rounded variant~~ → cut + petal merged (2026-09-21), then square everywhere with the lean on attention (2026-09-26).
- ~~Pre-publish component review, one by one~~ ✅ (2026-09-25): every component page opens with when to use the component, and when not to. Fixes for behavior and accessibility landed per component with tests. Library-wide outcomes: Field hands id, invalid, describedby, and labelledby to any control. Menu, popover, and dialog triggers carry aria-haspopup, aria-controls, and aria-expanded. Unstyled lists keep `role="list"`. Clock reads wait for mount (SSR day mismatch). Overlays return focus on close.
- ~~Blocks review~~ ✅ (2026-09-25): we checked all 16 blocks at desktop, phone, and dark, and fixed them per block. Examples of the fixes: the palette step of onboarding rendered `[object Object]`. The Enter key of chat sent mid-IME-conversion. Dashboard navigation was missing on phones. Focus followed nothing when a pane or screen replaced another. Publish done, see below.
- ~~Docs review, page by page~~ ✅ (2026-09-26/27): we checked home, guide, design, all components, all blocks, and the README against the design language. We removed the accent at rest, kept focus whenever a control removes itself, mirrored RTL, and shared Field wiring across every control (`joinIds`). Each bug that those passes found got a test.
- ~~Hanging headline, outline badge~~ ✅ `BlessSection headline="hanging"` / `#band`, `BlessBadge variant="outline"`.
- ~~Publish~~ ✅ (2026-09-27): `blessing-ui@0.1.0` on npm with CHANGELOG. Docs at ui.blessing.id, deployed to Cloudflare Pages by CI after every e2e browser passes on main.

- ~~Package as single `style.css` bundle or per-component CSS?~~ Both ✅: `preserveModules` + `cssCodeSplit`, `scripts/postbuild.mjs` links each `BlessX.js` to `BlessX.css` and assembles `blessing-ui.css`. `sideEffects` lists `**/*.css` and `dist/index.js` (so the tokens import survives tree-shaking). One component ≈ 2 KB gzip CSS, measured by `e2e/consumer`.
- ~~Router coupling~~ ✅ `blessLinkKey` provide + `useLink()`: ten link-rendering components render the provided RouterLink/NuxtLink for in-app hrefs, `<a>` otherwise. Zero router imports.
