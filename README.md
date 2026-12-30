<p align="center">
  <img src="apps/docs/public/logo.svg" width="96" height="96" alt="">
</p>

# Blessing UI

**Told like a Story**<br>
**For Everyone**

[![npm](https://img.shields.io/npm/v/blessing-ui)](https://www.npmjs.com/package/blessing-ui) [![ci](https://github.com/danceinthefake/blessing-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/danceinthefake/blessing-ui/actions/workflows/ci.yml)

Blessing UI is a Svelte 5 component library and a set of design tokens. Daylight, golden hour, and night are the three moods. Six palettes supply the accent, and the accent marks only a choice. The rules are in the [design language](https://ui.blessing.id/design/). The [story](https://ui.blessing.id/design/story/) tells where the look came from.

The published package is `blessing-ui` from `packages/svelte`. From 0.15, it is Svelte only. If you use Vue, install `blessing-ui@^0.14`. The frozen Vue 0.14 source remains in `packages/vue`, outside the pnpm workspace and CI. The docs use SvelteKit with Svelte islands.

Docs, with every component live: **[ui.blessing.id](https://ui.blessing.id)**

- 446 components, from button to data table to chat. Only `--bless-*` custom properties style them. There is no Tailwind dependency.
- Native platform first: `<dialog>`, Popover API, `<details>`, native form controls, `Intl` dates, and scroll-snap. There is no positioning, date, or table library.
- Accessible defaults: focus rings, ARIA tablist, dialog, and tables, and `prefers-reduced-motion`
- ESM and tree-shakable. `svelte` is the required peer. `@tiptap/core`, `@unovis/svelte`, and `marked` are optional. BlessButton is about 1.5 KB of JS and about 4.2 KB of CSS after gzip. The full catalog is about 390 KB of JS and about 86 KB of CSS after gzip.

## Install

If you use 0.16.0, read the [upgrade guide](MIGRATING.md). It shows how to use Expressions in 0.17.0 and keep your blocks.

```sh
pnpm add blessing-ui
```

Svelte 5.25 or later is a peer dependency.

```ts
import { BlessButton } from "blessing-ui";
```

That is all. Each component brings its own stylesheet, and the tokens come with the first import. To load all styles up front instead (no bundler, or a CDN):

```ts
import "blessing-ui/style.css"; // tokens + every component's styles
```

Fonts are not bundled. Load **Plus Jakarta Sans** (UI sans) and **Newsreader** (editorial serif display & `BlessNovelBox`) yourself, for example:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Tokens only (no components):

```css
@import "blessing-ui/tokens.css";
.tab[aria-selected="true"] {
  background: var(--bless-color-accent); /* the accent marks what is chosen */
}
```

## Usage

```svelte
<script lang="ts">
  import { BlessButton, BlessList, BlessListItem, BlessSection, BlessSidebarNav, BlessStage } from "blessing-ui";
</script>

<BlessStage>
  {#snippet sidebar()}
    <BlessSidebarNav items={[{ label: "News", href: "/news", meta: "04.04", badge: true }]} active="/news" />
  {/snippet}

  <BlessSection title="News">
    <BlessList>
      <BlessListItem meta="2019.04.04" badge href="/news/1">Blu-ray Disc BOX 発売決定</BlessListItem>
    </BlessList>
    <BlessButton href="/news">More</BlessButton>
  </BlessSection>
</BlessStage>
```

SvelteKit handles links. The install page shows a custom link. Bind a value with `bind:value` or `bind:open`.

The docs are also in [Bahasa Indonesia](https://ui.blessing.id/id/), including all 440 component guides and the instructions for all 48 blocks. You can try the examples and read the API descriptions in either language. The CLI templates keep the wording in the published package.

Components use English by default. Call `provideLabels(labelsId)` to use Indonesian for labels in the pack. Some controls take separate props, such as a date picker’s `placeholder`. You can also provide your own pack for another language. See [Translating](https://ui.blessing.id/guide/translating).

## Components

The catalog has 446 components across eight groups. Each component uses `--bless-*` tokens. The 440 reference pages on [ui.blessing.id](https://ui.blessing.id) include live examples. Related components can share a page.

### Primitives

| Component                             | Purpose                                                  |
| ------------------------------------- | -------------------------------------------------------- |
| `BlessSkew`                           | Plate that leans on attention. Its content stays upright |
| `BlessButton`                         | Button or anchor                                         |
| `BlessBadge`                          | Small label, ink by default                              |
| `BlessDash`                           | Inline 10×1px separator                                  |
| `BlessSeparator`                      | `<hr>` / vertical rule, optional label                   |
| `BlessIcon`                           | Drawn icons, or a wrapper for your own SVG               |
| `BlessText`                           | Typography helper                                        |
| `BlessLink`                           | Text link, always underlined, router-aware               |
| `BlessKbd`                            | Key combo                                                |
| `BlessHighlight`                      | Text with the search terms marked                        |
| `BlessReadMore`                       | Long text cut to some lines, with a button to show all   |
| `BlessSpoiler`                        | Text hidden under a blur until a click shows it          |
| `BlessFootnotes` / `BlessFootnoteRef` | Numbered notes with marks that link both ways            |
| `BlessGlossary`                       | A term with a dotted line that shows its meaning         |
| `BlessRelativeTime`                   | "3 hours ago" in any language, kept up to date           |
| `BlessThemeToggle`                    | Light/dark switch or 3-way group                         |
| `BlessLanguageSwitcher`               | Pick the language: a select, or links                    |
| `BlessSpinner`                        | Loading indicator (`role=status`)                        |
| `BlessEmpty`                          | Empty state                                              |
| `BlessButtonGroup`                    | Joined buttons                                           |
| `BlessIndicator`                      | Count / dot badge on any element                         |
| `BlessTimeline`                       | Vertical rail of events                                  |
| `BlessChangelog`                      | Release notes, with the changes in groups                |
| `BlessSwap`                           | Two-face toggle                                          |
| `BlessWatermarkOverlay`               | Tiled text watermark over content                        |
| `BlessCircularProgress`               | Ring progress                                            |
| `BlessLoadingBar` + `useLoadingBar()` | Top-of-page progress                                     |
| `BlessSlideTransition`                | Height 0 ↔ auto                                          |
| `BlessClientOnly`                     | Browser-only render                                      |
| `BlessChip`                           | Compact token, removable                                 |
| `BlessTagCloud`                       | Tags sized by weight                                     |
| `BlessMeterGroup`                     | Multi-segment meter                                      |
| `BlessConnectionStatus`               | Online, offline, or reconnecting                         |
| `BlessBlockUI`                        | Blocking overlay                                         |
| `BlessMockup`                         | Browser / window / phone frame                           |
| `BlessItem`                           | Media + title + description + actions                    |
| `BlessAvatar`                         | Image with initials fallback                             |
| `BlessAvatarGroup`                    | Fused row of avatars with a +N plate                     |
| `BlessSkeleton`                       | Placeholder that breathes (no shimmer)                   |
| `BlessAspectRatio`                    | Ratio box                                                |
| `BlessProgress`                       | Bar, determinate or not                                  |
| `BlessAlert`                          | Inline notice                                            |
| `BlessBanner`                         | Page-wide announcement bar                               |
| `BlessConsentBanner`                  | A cookie consent bar with a choice per category          |
| `BlessNotificationPrefs`              | A grid of events by channel                              |
| `BlessCopyButton`                     | Copy text, with a Copied state                           |

### Forms

| Component                          | Purpose                                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `BlessLabel`                       | `<label>` with required mark and hint                                                                   |
| `BlessInput`                       | Text-like input                                                                                         |
| `BlessInputGroup`                  | Shared surface: addons + any control                                                                    |
| `BlessTextarea`                    | Auto-growing textarea                                                                                   |
| `BlessCheckbox`                    | Native checkbox                                                                                         |
| `BlessRadioGroup` / `BlessRadio`   | Native radios                                                                                           |
| `BlessSwitch`                      | `role=switch` toggle                                                                                    |
| `BlessRating`                      | Star rating on native radios                                                                            |
| `BlessFileInput`                   | File input + drop zone                                                                                  |
| `BlessColorPicker`                 | `<input type=color>` + swatches                                                                         |
| `BlessColorSwatches`               | A set of ready colors, to pick one                                                                      |
| `BlessContrastChecker`             | Two colors in, the contrast ratio and WCAG levels out                                                   |
| `BlessPaletteViewer`               | The shades of each color with the contrast                                                              |
| `BlessIconPicker`                  | A grid of your icons with a search                                                                      |
| `BlessTypeScale`                   | A specimen of the font sizes                                                                            |
| `BlessPasswordMeter`               | Strength `<meter>` from rules                                                                           |
| `BlessListbox`                     | `role=listbox`, keyboard + typeahead                                                                    |
| `BlessKnob`                        | Rotary dial on `<input type=range>`                                                                     |
| `BlessSignaturePad`                | Canvas signature                                                                                        |
| `BlessEditor`                      | Rich text toolbar for Tiptap                                                                            |
| `BlessRange`                       | Two-thumb range                                                                                         |
| `BlessTimePicker`                  | `<input type=time>` + datalist                                                                          |
| `BlessSlotPicker`                  | The free times of a day, as buttons to pick one                                                         |
| `BlessSeatPicker`                  | A map of seats in rows, with prices by zone                                                             |
| `BlessTicket`                      | An event ticket with a tear line and a QR code                                                          |
| `BlessRsvp`                        | Going, maybe, or not going, with counts                                                                 |
| `BlessCountdownBanner`             | A strip with the time left to an event                                                                  |
| `BlessAvailabilityGrid`            | A week of time cells, to mark when a person is free                                                     |
| `BlessDateTimePicker`              | A date and a time in one field                                                                          |
| `BlessCronInput`                   | A cron schedule, with the next run times                                                                |
| `BlessRecurrencePicker`            | A rule that repeats, in one sentence                                                                    |
| `BlessOpeningHours`                | The hours of each day, and Open now                                                                     |
| `BlessHabitTracker`                | A grid of days for each habit, with the streak                                                          |
| `BlessQuotaUsage`                  | The limits of a plan as bars, with the use in words                                                     |
| `BlessKeyValueEditor`              | Rows of key and value pairs to edit                                                                     |
| `BlessQueryBuilder`                | Filter rules in nested all and any groups                                                               |
| `BlessRuleBuilder`                 | When, if, then automation rules                                                                         |
| `BlessFilterBar`                   | Filters as chips in a row                                                                               |
| `BlessFacetFilter`                 | Catalog filters with counts and a price range                                                           |
| `BlessStoreLocator`                | Stores by distance with hours and directions                                                            |
| `BlessDeliveryPicker`              | A delivery day and time window with fees                                                                |
| `BlessOrderHistory`                | Past orders with status and buy again                                                                   |
| `BlessReturnRequest`               | Pick items and a reason for a return                                                                    |
| `BlessEmojiPicker`                 | Search and pick an emoji, by group, recent first                                                        |
| `BlessUploader`                    | Upload queue                                                                                            |
| `BlessInputNumber`                 | Number with ± and Intl format                                                                           |
| `BlessPasswordInput`               | Password + reveal + meter                                                                               |
| `BlessApiKeyField`                 | A secret key with show, copy and make a new key                                                         |
| `BlessPermissionMatrix`            | Roles by permissions as check boxes                                                                     |
| `BlessFeatureFlags`                | Flags with a switch and the rollout share                                                               |
| `BlessIncidentTimeline`            | The updates of an incident with states and times                                                        |
| `BlessSystemStatus`                | The parts of a service with their state                                                                 |
| `BlessWebhookLog`                  | Sent events with the status and a retry button                                                          |
| `BlessInputTags`                   | Free-text tags                                                                                          |
| `BlessFloatLabel`                  | Floating / in-field label                                                                               |
| `BlessFieldset`                    | `<fieldset>` + legend                                                                                   |
| `BlessInplace`                     | Click to edit                                                                                           |
| `BlessCompare`                     | Before / after slider                                                                                   |
| `BlessCascadeSelect`               | Nested options, one column per level                                                                    |
| `BlessTreeSelect`                  | Tree in a popover                                                                                       |
| `BlessInputMask`                   | Pattern-masked `BlessInput`                                                                             |
| `BlessCardInput`                   | Card number: groups, brand, Luhn check                                                                  |
| `BlessDurationInput`               | Time as `h:mm:ss` or `1h 30m`                                                                           |
| `BlessPhoneInput`                  | Country code and phone number (E.164)                                                                   |
| `BlessAddressFields`               | Address fields that follow the country                                                                  |
| `BlessPresetRange`                 | A date range with presets next to a calendar                                                            |
| `BlessOrderList`                   | Reorderable list                                                                                        |
| `BlessCountUp`                     | Number that counts up to its value, optionally as odometer reels                                        |
| `BlessTimer`                       | Countdown, stopwatch or interval timer with Start / Pause / Reset                                       |
| `BlessGauge`                       | Read-only gauge with zones, as a half circle or a bar (role=meter)                                      |
| `BlessGantt`                       | Schedule: task bars on a day axis with progress, dependencies and a today line. Draggable if `editable` |
| `BlessShortcutRecorder`            | Press-to-record key combo with conflict detection                                                       |
| `BlessShortcutSheet`               | Keyboard shortcuts in groups, with a search                                                             |
| `BlessDiff`                        | Line diff of two texts, inline or side by side, with folding                                            |
| `BlessCodeBlock`                   | Code listing with copy, line marks, line numbers and file tabs. You bring the highlighter               |
| `BlessCodeTabs`                    | One command in tabs for each package manager                                                            |
| `BlessMarkdown`                    | Markdown text, rendered without `v-html` ([marked](https://marked.js.org/) lexer, installed by you)     |
| `BlessMarkdownPreview`             | Read and edit Markdown in Editorial, Studio, and Story layouts                                           |
| `BlessArticleHeader`               | The top of an article                                                                                   |
| `BlessShareBar`                    | Share with Web Share or copy the link                                                                   |
| `BlessRelatedArticles`             | Articles to read next                                                                                   |
| `BlessMarquee`                     | Ticker with no visible loop point. Pauses on hover, focus and a button. Still under reduced motion      |
| `BlessMasonry`                     | Variable-height cards packed into columns, in reading order                                             |
| `BlessSplitView`                   | Master / detail: draggable divider on a wide screen, one pane at a time on a narrow screen              |
| `BlessRadialMenu`                  | Round menu around the pointer: right-click, long touch (slide and release) or the menu key              |
| `BlessLoupe`                       | Magnifier lens over an image: hover, touch-drag or arrow keys                                           |
| `BlessSliderCaptcha`               | Slide the piece into the gap (a human check, not security)                                              |
| `BlessSwipeDeck`                   | Stack of cards: swipe or press to accept / reject / skip                                                |
| `BlessHotspots`                    | Numbered pins on an image or diagram, each with a popover                                               |
| `BlessCropper`                     | Crop and rotate an image. Exports the cropped pixels                                                    |
| `BlessKanban`                      | Board: columns of cards, drag or keys between columns                                                   |
| `BlessStickyBoard`                 | Sticky notes that you add, edit, color and move                                                         |
| `BlessTaskList`                    | Tasks with an assignee, a due date and subtasks                                                         |
| `BlessApprovalFlow`                | The steps of a request with approvers                                                                   |
| `BlessVersionHistory`              | Saved versions with a restore button                                                                    |
| `BlessMention`                     | Textarea with `@` / `#` suggestions                                                                     |
| `BlessHeatmapCalendar`             | Activity grid, one square per day                                                                       |
| `BlessUptimeBar`                   | Status history, one segment per period                                                                  |
| `BlessSortable`                    | Reorder a list or grid by drag handle or keyboard                                                       |
| `BlessPickList`                    | Transfer between two listboxes                                                                          |
| `BlessSelect`                      | Styled native `<select>` (picker styled too on Chrome 135+)                                             |
| `BlessSlider`                      | Native range                                                                                            |
| `BlessToggle` / `BlessToggleGroup` | Pressed buttons                                                                                         |
| `BlessCombobox`                    | Searchable select                                                                                       |
| `BlessTimezonePicker`              | IANA time zone search with offsets                                                                      |
| `BlessDatePicker`                  | Calendar in a popover                                                                                   |
| `BlessCalendar`                    | Month grid                                                                                              |
| `BlessInputOTP`                    | One-time code cells                                                                                     |
| `BlessPinPad`                      | On-screen keypad for a PIN                                                                              |
| `BlessForm` / `BlessField`         | Constraint-API form + field wiring, optional schema                                                     |
| `BlessNodeGraph`                   | Editable node-and-link diagram. Keyboard linking, acyclic option                                        |
| `BlessFormula`                     | Safe expression field: live result, exact errors, did-you-mean, variable chips                          |
| `BlessRangeCalendar`               | Month where drags add or remove days (availability). Keyboard painting, blocks summary                  |
| `BlessScheduler`                   | Day/week time grid. Drag to create/move/resize, overlap lanes, keyboard, snap                           |
| `BlessEventCalendar`               | A month of events in a grid                                                                             |

### Layout & navigation

| Component                                   | Purpose                                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `BlessStage`                                | Page shell, sidebar → drawer under 800px                                                      |
| `BlessSidebarNav`                           | Vertical nav list                                                                             |
| `BlessNavigationMenu`                       | Horizontal nav with panels                                                                    |
| `BlessMenubar`                              | Bar of `BlessDropdownMenu`s                                                                   |
| `BlessSteps`                                | Stepper                                                                                       |
| `BlessTree`                                 | Nested `<details>` tree                                                                       |
| `BlessFileTree`                             | Files and folders from a flat list of paths                                                   |
| `BlessJsonViewer`                           | Any value as an open-and-close tree                                                           |
| `BlessLogViewer`                            | A live log with colors, a filter, and follow                                                  |
| `BlessTerminal`                             | Shell output with a prompt and history                                                        |
| `BlessApiEndpoint`                          | One endpoint of an API reference                                                              |
| `BlessDeployList`                           | Deploys with state and rollback                                                               |
| `BlessCommitList`                           | Commits by day with hashes and changes                                                        |
| `BlessRequestInspector`                     | One HTTP request and its response                                                             |
| `BlessMapPins`                              | Web map tiles with pins                                                                       |
| `BlessRouteSteps`                           | The turns of a route                                                                          |
| `BlessWeatherForecast`                      | Weather now and for the next days                                                             |
| `BlessMeasureConverter`                     | Length, mass, volume, and temperature                                                         |
| `BlessPlaceSearch`                          | Search for places with distance                                                               |
| `BlessSearchResult`                         | One search hit with marked words                                                              |
| `BlessSearchResults`                        | A results page with facets and pages                                                          |
| `BlessAzIndex`                              | A list by first letter with a jump bar                                                        |
| `BlessKnowledgeArticle`                     | A help article with contents and feedback                                                     |
| `BlessSavedForm`                            | A long form that keeps a draft                                                                |
| `BlessCheckAnswers`                         | Answers to review before you send                                                             |
| `BlessApplicationStatus`                    | Where a request is and what comes next                                                        |
| `BlessEligibilityCheck`                     | Questions that lead to a result                                                               |
| `BlessDocumentChecklist`                    | Documents to send with their state                                                            |
| `BlessLogoCloud`                            | Customer logos in a calm grid                                                                 |
| `BlessFeatureGrid`                          | Product features with icons                                                                   |
| `BlessTeamGrid`                             | The people of a team                                                                          |
| `BlessContactForm`                          | A contact form with a clear result                                                            |
| `BlessPortfolioGrid`                        | Work in a grid with filters                                                                   |
| `BlessArtifactPanel`                        | A document the model writes, with versions                                                    |
| `BlessContextChips`                         | Files and pages that go with a message                                                        |
| `BlessRunTrace`                             | The steps of an agent run                                                                     |
| `BlessPromptLibrary`                        | Saved prompts with fill-in fields                                                             |
| `BlessAnswerCompare`                        | Two answers and a vote                                                                        |
| `BlessTokenCost`                            | The tokens of a request and their cost                                                        |
| `BlessContainer`                            | Centerd max-width box                                                                         |
| `BlessStack`                                | Flex row / column                                                                             |
| `BlessGrid`                                 | Responsive columns                                                                            |
| `BlessScrollTop`                            | Back-to-top button                                                                            |
| `BlessReadingProgress`                      | A thin bar that fills as the reader scrolls                                                   |
| `BlessAffix`                                | Sticky wrapper                                                                                |
| `BlessToc`                                  | Table of contents with the current heading marked                                             |
| `BlessToolbar`                              | Start / center / end bar                                                                      |
| `BlessSelectionToolbar`                     | Actions above the selected text                                                               |
| `BlessBulkActionBar`                        | A bar of actions for the selected rows                                                        |
| `BlessPanel`                                | Titled box                                                                                    |
| `BlessStepper`                              | Steps + panels                                                                                |
| `BlessSplitButton`                          | Button + menu                                                                                 |
| `BlessDataView`                             | List / grid + pagination                                                                      |
| `BlessDeferredContent`                      | Mount on scroll into view                                                                     |
| `BlessTreeTable`                            | Expandable rows                                                                               |
| `BlessOrgChart`                             | Node tree with connectors                                                                     |
| `BlessBottomTabs`                           | Mobile bottom nav / dock                                                                      |
| `BlessSpeedDial`                            | FAB with fan-out actions                                                                      |
| `BlessVirtualScroller`                      | Windowed list (fixed row height)                                                              |
| `BlessBreadcrumb`                           | Trail                                                                                         |
| `BlessPagination`                           | Page list                                                                                     |
| `BlessTabs`                                 | ARIA tablist                                                                                  |
| `BlessSection` / `BlessWatermark`           | Titled block with a giant watermark word                                                      |
| `BlessEyecatch`                             | Anime title card: kicker, title, big number, accent slash                                     |
| `BlessBackground`                           | Tiled texture layer                                                                           |
| `BlessCard`                                 | Flat surface                                                                                  |
| `BlessList` / `BlessListItem`               | Divided rows                                                                                  |
| `BlessCollapsible` / `BlessAccordion(Item)` | `<details>` based                                                                             |
| `BlessScrollArea`                           | Thin scrollbar + fade                                                                         |
| `BlessResizable`                            | Two-pane split                                                                                |
| `BlessTable`                                | Typed table, stacks on mobile                                                                 |
| `BlessDataTable`                            | Table + sort/search/select/paginate                                                           |
| `BlessSpreadsheet`                          | A grid of cells to edit and paste into                                                        |
| `BlessInfiniteCanvas`                       | Pan / zoom surface. Ctrl+wheel and pinch zoom, arrows and +/− from the keyboard               |
| `BlessDock`                                 | Magnifying icon dock. Toolbar keys, links or buttons, badge. Off for touch and reduced motion |

### Overlays

| Component                         | Purpose                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `BlessModal`                      | Native `<dialog>`                                                                  |
| `BlessAlertDialog`                | Confirm dialog                                                                     |
| `BlessSheet`                      | Side panel                                                                         |
| `BlessDrawer`                     | Bottom sheet with swipe-to-close                                                   |
| `BlessPopover`                    | Popover API panel                                                                  |
| `BlessTooltip`                    | Hover/focus tip                                                                    |
| `BlessHoverCard`                  | Rich hover popover                                                                 |
| `BlessDropdownMenu`               | ARIA menu                                                                          |
| `BlessContextMenu`                | Menu on right click                                                                |
| `BlessCommand`                    | ⌘K palette                                                                         |
| `BlessGallery`                    | Thumb grid + lightbox                                                              |
| `BlessLightbox`                   | One image from a list, in full, with zoom and swipe                                |
| `BlessConfirmPopup`               | Confirm in a popover                                                               |
| `BlessDialogHost` + `useDialog()` | Programmatic modals                                                                |
| `BlessTour`                       | Spotlight walkthrough                                                              |
| `BlessToaster` + `useToast()`     | Notifications                                                                      |
| `BlessNotificationInbox`          | Bell with a badge and a list of notices                                            |
| `BlessSplash`                     | First-visit overlay                                                                |
| `BlessConfetti`                   | Confetti burst fired with `fire(from?, angle?)`. Off under reduced motion          |
| `BlessCoachmark`                  | Pulsing new-dot with a bubble. Remembers dismissal by id                           |
| `BlessOnboardingChecklist`        | Getting-started checklist: real checkboxes, progress, collapse, dismiss, persisted |

### Conversation

| Component               | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `BlessMessage`          | Avatar + header + content + footer row              |
| `BlessThread`           | Nested comment thread                               |
| `BlessMarginComments`   | Comments next to the parts of a text                |
| `BlessShareAccess`      | Who can open a file, and how                        |
| `BlessMindMap`          | A central idea with branches                        |
| `BlessTimeTracker`      | Timer and time entries by day                       |
| `BlessRoomBooking`      | Rooms and free times for a day                      |
| `BlessFileBrowser`      | Files of a folder as a grid or a list               |
| `BlessReactions`        | Emoji reactions with counts under a post            |
| `BlessActivityFeed`     | What people did, in groups by day                   |
| `BlessPostComposer`     | Write a post with images and a poll                 |
| `BlessStories`          | Story rings and a timed viewer                      |
| `BlessFollowButton`     | Follow with the count of followers                  |
| `BlessTrendList`        | Topics people talk about now                        |
| `BlessReportDialog`     | Report a post or a person                           |
| `BlessGroupCard`        | A group with a cover and a join button              |
| `BlessForumTopics`      | Forum topics with replies and the last post         |
| `BlessLeaderboard`      | Ranked rows with the place, the move and the score  |
| `BlessReviewSummary`    | The average stars and a bar for each level          |
| `BlessProfileCard`      | A person with a cover, a bio, counts and follow     |
| `BlessBubble`           | Message bubble                                      |
| `BlessReadReceipt`      | Sent, delivered, and read marks                     |
| `BlessEmailView`        | An email with sender, recipients, attachments       |
| `BlessEmailComposer`    | To, Cc, subject, and message fields                 |
| `BlessCallScreen`       | Video tiles with call controls                      |
| `BlessContactPicker`    | Search people and pick one or more                  |
| `BlessMarker`           | Inline status / note / separator / row              |
| `BlessAttachment`       | File / image chip                                   |
| `BlessMessageScroller`  | Chat viewport                                       |
| `BlessConversationList` | Chats with the last message and unread count        |
| `BlessQuestionnaire`    | Multi-step single/multiple/freeform                 |
| `BlessQuiz`             | Questions with choices, a check and a score         |
| `BlessFlashcards`       | Cards with a question and an answer                 |
| `BlessLessonPath`       | The lessons of a course as a path                   |
| `BlessCourseCard`       | A course with its facts and progress                |
| `BlessGradebook`        | Scores by student and assignment                    |
| `BlessAssignment`       | Instructions, hand-in, and grade                    |
| `BlessCertificate`      | A certificate of completion                         |
| `BlessLessonVideo`      | A video with notes in time                          |
| `BlessAchievements`     | Badges that a user earns, with progress             |
| `BlessPoll`             | One-question vote with results                      |
| `BlessPresenceCursors`  | Live pointers of other people over an area          |
| `BlessTypingIndicator`  | Who is typing now                                   |
| `BlessPromptInput`      | The text box of a chat with an assistant            |
| `BlessStreamingText`    | Text that comes in part by part, with a caret       |
| `BlessToolCall`         | One step of an assistant, with its input and output |
| `BlessReasoning`        | The thinking of a model, in a panel that folds      |
| `BlessSources`          | The sources of a reply, with numbered marks         |
| `BlessMessageFeedback`  | Good, bad, copy and retry under a reply             |
| `BlessContextMeter`     | How much of the context window the tokens use       |
| `BlessModelPicker`      | A select for a model, with notes and marks          |
| `BlessAgentPlan`        | The steps of an agent, each with its state          |
| `BlessChatHistory`      | Past chats in groups by age                         |
| `BlessVoiceInput`       | A microphone button that turns speech into text     |
| `BlessSuggestions`      | Ready prompts as a row of chips                     |

### Chart

| Component                  | Purpose                                                             |
| -------------------------- | ------------------------------------------------------------------- |
| `BlessChart`               | Themed frame for any [Unovis](https://unovis.dev) chart             |
| `BlessQrCode`              | QR SVG from a module matrix ([uqr](https://github.com/unjs/uqr))    |
| `BlessSparkline`           | Tiny inline trend: line, bar or win/loss                            |
| `BlessStat`                | KPI tile: value, change, trend                                      |
| `BlessVitalsPanel`         | Body readings with the normal range                                 |
| `BlessMedicationSchedule`  | Doses for the day to mark as taken                                  |
| `BlessWorkoutLog`          | Sets with weight and reps, and last time                            |
| `BlessBodyMap`             | A body outline to point at pain                                     |
| `BlessAppointmentCard`     | A visit with the doctor, place, and time                            |
| `BlessDeviceTile`          | A device with a switch and a reading                                |
| `BlessThermostat`          | A dial for the target temperature                                   |
| `BlessFloorPlan`           | Rooms of a home with their devices                                  |
| `BlessSceneButtons`        | Buttons that set many devices at once                               |
| `BlessBatteryLevel`        | Battery charge with charging and low                                |
| `BlessBalanceCard`         | An account balance with the change                                  |
| `BlessTransactionList`     | Payments grouped by day with totals                                 |
| `BlessPriceTicker`         | Prices that scroll, with the change                                 |
| `BlessDescriptions`        | Label and value pairs for a detail page                             |
| `BlessRecordHeader`        | The top of a record page                                            |
| `BlessCsvImport`           | Import a CSV with column matching                                   |
| `BlessAuditLog`            | Who changed what, with old and new values                           |
| `BlessInvoice`             | An invoice with lines, tax, and totals                              |
| `BlessTicketView`          | A help desk ticket with a reply box                                 |
| `BlessSlaTimer`            | Time left to answer, with a breach state                            |
| `BlessLineItemEditor`      | Rows of products with totals                                        |
| `BlessJournalEntry`        | Debit and credit lines that must balance                            |
| `BlessStockLevels`         | Stock with a reorder point and low state                            |
| `BlessBillOfMaterials`     | A tree of parts with quantities                                     |
| `BlessSkuField`            | A barcode or SKU field for scanners                                 |
| `BlessUnitConverter`       | Convert between units such as boxes and pieces                      |
| `BlessDocumentStatus`      | The states of a document with the next step                         |
| `BlessPayslip`             | Pay of a period with the net pay                                    |
| `BlessWorkOrderCard`       | A work order with progress and state                                |
| `BlessProductionCounter`   | Good and scrap counts with big buttons                              |
| `BlessMachineBoard`        | Machines with their state and time                                  |
| `BlessOeeGauge`            | OEE from availability, performance, quality                         |
| `BlessDowntimePicker`      | The reason for a stop, with big buttons                             |
| `BlessWorkInstructions`    | The steps of a job with pictures                                    |
| `BlessQualityCheck`        | Pass or fail checks and measures with limits                        |
| `BlessShiftHandover`       | Notes from one shift to the next                                    |
| `BlessPickingList`         | Items to pick with a scan to confirm                                |
| `BlessTreemap`             | Squarified treemap of a tree of sizes. Drill-down path and keyboard |
| `BlessSankey`              | Flows between steps, as bands                                       |
| `BlessBarChart`            | Bars for categories, side by side or stacked                        |
| `BlessLineChart`           | Lines or areas over a number or a date axis                         |
| `BlessDonutChart`          | Parts of one whole, as a ring or a pie                              |
| `BlessScatterChart`        | Points on two number axes, or bubbles with a size                   |
| `BlessBoxPlot`             | The spread of values in groups                                      |
| `BlessHeatmap`             | A grid of rows and columns, colored by value                        |
| `BlessHistogram`           | Raw values in round bins, as bars                                   |
| `BlessWaterfallChart`      | How a value goes up and down, step by step                          |
| `BlessBulletChart`         | One value against a target and bands, in one thin bar               |
| `BlessCandlestick`         | Open, high, low and close of each period                            |
| `BlessOrderBook`           | Bids and asks with depth and spread                                 |
| `BlessCurrencyConverter`   | Convert an amount between currencies                                |
| `BlessBudgetBars`          | Spending against the plan by category                               |
| `BlessPaymentSchedule`     | The payments of a loan, month by month                              |
| `BlessSunburst`            | A tree of parts as rings around a center                            |
| `BlessDumbbell`            | Two values for each row, joined by a line                           |
| `BlessWaffle`              | Parts of a whole as a grid of 100 squares                           |
| `BlessPyramid`             | Back-to-back bars for two groups on each row                        |
| `BlessRadialBar`           | Rings that fill to a share, one for each goal                       |
| `BlessStreamgraph`         | Stacked areas around a center line                                  |
| `BlessPareto`              | Bars from high to low, with the running share                       |
| `BlessBumpChart`           | The rank of each item over time                                     |
| `BlessLollipop`            | A thin stick with a dot for each category                           |
| `BlessVenn`                | Two or three circles that overlap                                   |
| `BlessRoseChart`           | Wedges of equal angle whose size is the value                       |
| `BlessSlopeChart`          | Two columns with a line for each item                               |
| `BlessBeeswarm`            | Each value as a dot on one axis, with no overlap                    |
| `BlessMarimekko`           | Bars whose width and height both show a share                       |
| `BlessPictogram`           | A count as rows of icons                                            |
| `BlessRangeChart`          | Floating bars from a low to a high value                            |
| `BlessChordDiagram`        | Groups around a circle with ribbons for flows                       |
| `BlessParallelCoordinates` | Each item as a line across several axes                             |
| `BlessSmallMultiples`      | A grid of small line charts on one scale                            |
| `BlessSleepChart`          | The stages of sleep across a night                                  |
| `BlessControlChart`        | Measures over time with control limits                              |
| `BlessPricingTable`        | Plans side by side, with a monthly or yearly switch                 |
| `BlessPrice`               | A price with a sale and a unit price                                |
| `BlessProductCard`         | A product with image, price, rating, add                            |
| `BlessCartDrawer`          | The cart in a side panel with checkout                              |
| `BlessWishlistButton`      | A heart that saves a product                                        |
| `BlessTestimonials`        | Quotes with a name, a role and stars                                |
| `BlessFaqSearch`           | Questions and answers with a search                                 |
| `BlessComparisonTable`     | Features by plan, with checks and values                            |
| `BlessNewsletterSignup`    | An email field and a button, with a thank-you                       |
| `BlessOrderSummary`        | The lines of an order, then the sums and the total                  |
| `BlessCouponInput`         | A field for a code, then the saving                                 |
| `BlessShipmentTracker`     | The steps of a delivery, with the latest update                     |
| `BlessVariantPicker`       | The options of a product, with sold-out values                      |
| `BlessFunnel`              | Stages with the share left at each step                             |
| `BlessRadar`               | Spider chart, one shape per series                                  |

Blessing does not bundle a chart library. `BlessChart` maps `--bless-color-chart-{1..5}`, type and dark mode onto Unovis' `--vis-*` variables, and adds a legend. Install Unovis yourself:

```sh
pnpm add @unovis/svelte @unovis/ts
```

```svelte
<BlessChart title="Views" legend={["S1", "S2"]}>
  <VisXYContainer {data}>
    <VisLine x={(d) => d.x} y={[(d) => d.a, (d) => d.b]} />
    <VisAxis type="x" /><VisAxis type="y" />
    <VisTooltip /><VisCrosshair />
  </VisXYContainer>
</BlessChart>
```

Any other SVG chart library works too. Read `var(--bless-color-chart-N)` for series colors.

### Mobile

| Component             | Purpose                    |
| --------------------- | -------------------------- |
| `BlessLayout`         | App shell                  |
| `BlessPullToRefresh`  | Drag down to reload        |
| `BlessSlideItem`      | Swipe a row for actions    |
| `BlessActionSheet`    | Actions in a bottom drawer |
| `BlessTabPanels`      | Swipeable panels           |
| `BlessInfiniteScroll` | Load more at the end       |

Gestures: `usePan(el, cb)` · `useSwipe(el, cb, { threshold, axis })` · `useLongPress(el, cb, { ms })` · `useTouchRepeat(el, cb, { delay, interval })`. Safe-area tokens `--bless-safe-{top,bottom,left,right}`.

### Media

| Component               | Purpose                                                                         |
| ----------------------- | ------------------------------------------------------------------------------- |
| `BlessImg`              | Lazy image                                                                      |
| `BlessFigure`           | An image with a caption and a credit                                            |
| `BlessPullQuote`        | A big quote with the speaker                                                    |
| `BlessLiveBlog`         | Timed updates with a new-updates button                                         |
| `BlessPaywall`          | The end of a free preview with plans                                            |
| `BlessVideo`            | Responsive embed / video                                                        |
| `BlessParallax`         | Slow-scrolling background                                                       |
| `BlessCarousel`         | Scroll-snap slider                                                              |
| `BlessPosterRow`        | A row of posters that scrolls                                                   |
| `BlessEpisodeList`      | Episodes with length, summary, and progress                                     |
| `BlessPlayQueue`        | The next tracks in order                                                        |
| `BlessContinueWatching` | Where you stopped, with a remove button                                         |
| `BlessAudioPlayer`      | Track list player                                                               |
| `BlessMiniPlayer`       | A small player with the controls                                                |
| `BlessWaveform`         | Audio peaks to click or key to seek                                             |
| `BlessTranscript`       | Lines of text that follow the media time                                        |
| `BlessLyrics`           | Song lines that follow the playback                                             |
| `BlessChapterList`      | The chapters of an episode, with the current one                                |
| `BlessWorldClock`       | The time now in several time zones                                              |
| `BlessAudioRecorder`    | Record from the microphone, with a preview                                      |
| `BlessCameraCapture`    | Take a photo with the camera, in the page                                       |
| `BlessAnnotator`        | Draw / move / resize boxes and pins on an image. Regions as fractions. Keyboard |

### Runes

`useMedia(query?)` · `reducedMotion()` / `scrollBehavior(b?)` · `useHash()` · `useScrollSpy(ids | selector, { rootMargin, getRoot })` → `{ active }` · `useAnimateOnScroll(() => el, { threshold, rootMargin, once })` → `{ visible }` · `useDialog()` → `{ open, close }` · gestures (see Mobile) · `useResizeObserver(() => el)` · `useFullscreen(() => el)` · `useVisibility()` · `useScroll(() => el)` · `useLoadingBar()` · `applyMask(mask, input)` / `unmask(mask, masked)` · `useTheme()` → `{ theme, isDark, set, toggle, palette, setPalette }` · `useFloating(() => anchor, () => floating, () => active, { placement, offset, padding, boundary, arrow })` → `{ x, y, side, arrowX, arrowY, update }` · `useToast()` · `useDataTable(rows, { rowKey, pageSize, searchKeys, server, total })` · date helpers `toISO` `fromISO` `addDays` `addMonths` `isoToday`. Each rune takes a getter for an element or a value, and returns an object with live values. Read them from the object, for example `spy.active`, because a destructured value does not update.

### Types

`BlessNavItem`, `BlessNavMenuItem`, `BlessTab`, `BlessGalleryItem`, `BlessColumn<T>`, `BlessDataColumn<T>`, `BlessOption<T>`, `BlessTrack`, `BlessMenuItem`, `BlessCommandItem`, `BlessCrumb`, `BlessToastOptions`, `BlessTheme`, `BlessStep`, `BlessTimelineItem`, `BlessTreeNode`, `BlessPasswordRule`, `BlessBottomTab`, `BlessSpeedDialAction`, `BlessTourStep`, `BlessEditorTool`, `BlessMeterSegment`, `BlessCascadeOption`, `BlessDialogOptions`, `BlessAction`, `PanEvent`, `SwipeDirection`, `BlessUpload`, `BlessReaction`, `BlessQuestion`, `BlessQuestionChoice`, `BlessAnswers`, `Placement`, `DataTableState`.

## Blocks

Finished sections (a news list, a sign-in form, a dashboard shell) ship as source that you copy into your project. They are not a package that you import. Each section is a folder. The folder holds `index.svelte`, optional `parts/`, `use<Name>.svelte.ts`, `domain.ts`, and `api.ts` with an offline mock. It imports only from `blessing-ui` and itself. Run `npx blessing-ui add <block>` to copy one into `src/features/` (SvelteKit: `src/lib/features/`), and `npx blessing-ui list` to see them all. Browse them under **Blocks** in the docs. The contract is in `apps/docs/blocks/README.md`.

## Tokens

All styling reads `--bless-*` custom properties defined in `tokens.css`. Override on `:root` (or any subtree) to theme:

```css
:root {
  --bless-color-accent: #4090d0;
  --bless-lean: -6deg;
}
```

| Group              | Props                                                                                                                                                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color              | `--bless-color-{text,text-muted,bg,surface,surface-2,watermark,accent,accent-soft,accent-2,accent-text,danger,badge,warning,success,info,on-accent,on-text,on-light,border,rule,backdrop,media-bg,chart-1..5}`        |
| Font               | `--bless-font-sans`, `--bless-font-weight-{thin,light,normal,bold}`                                                                                                                                                   |
| Type scale         | `--bless-text-{2xs,xs,sm,md,lg,xl,headline,display}` (fluid `clamp()`, 8→151px)                                                                                                                                       |
| Leading / tracking | `--bless-leading-{none,tight,normal}`, `--bless-tracking-{tight,normal,wide,wider}`                                                                                                                                   |
| Space              | `--bless-space-{1,2,3,4,6,8,12,16}` (4px base)                                                                                                                                                                        |
| Shape              | `--bless-lean`, `--bless-skew`, `--bless-skew-counter`, `--bless-petal`, `--bless-radius-petal` (+`-lg`), `--bless-radius`, `--bless-radius-plate` (0, override points), `--bless-border-width`, `--bless-dash-width` |
| Elevation          | `--bless-shadow-plate` (the 1px accent offset behind anything that floats), `--bless-shadow-{none,md}`                                                                                                                |
| Motion             | `--bless-duration-{fast,base,slow,slower}`, `--bless-ease-{in-out,out,linear}`, `--bless-hover-opacity`, `--bless-press-scale`                                                                                        |
| Layout             | `--bless-sidebar-width`, `--bless-sidebar-inner`, `--bless-content-max`, `--bless-z-{bg,nav,modal}`                                                                                                                   |

### Palettes

Megumi's pink is the default accent. Five more accents exist: `data-palette="utaha" | "izumi" | "michiru" | "eriri" | "tomoya"` on `<html>`. They swap only the accent tokens. Grays and dark mode are untouched. `BlessPaletteToggle` switches them, and `useTheme().setPalette()` saves the choice.

### Dark mode

Grays invert, the accent family stays the same, and `--bless-font-weight-thin` changes from 100 to 300 (hairlines look thinner as light text on a dark background). Dark mode follows `prefers-color-scheme` by default. To force one theme, set `data-theme="dark"` or `"light"` on `<html>`. `useTheme()` saves the choice in `localStorage` (`bless-theme`) and applies the attribute. `BlessThemeToggle` is the ready-made control. Override the dark palette under `:root[data-theme="dark"]` and inside the `prefers-color-scheme: dark` block in `tokens.css`.

Durations collapse to `0s` under `prefers-reduced-motion`. Tailwind v4 users can map tokens in `@theme { --color-accent: var(--bless-color-accent); }`.

## Conventions

- Components `Bless*`, CSS classes `bless-<component>__<part>` / `--<modifier>`, no scoped styles or shadow DOM so overrides are plain CSS.
- Color/size props take token keys, never raw values.
- Bind open and selected state with `bind:open` or `bind:value`. There is no router dependency. A link renders an `a` element. Call `provideLink` when you want a custom link component.

## Development

Before changing a component, block, or documentation example, follow the [design review process](DESIGN-LANGUAGE.md#design-review-process). Record your answers in the [pull request checklist](.github/pull_request_template.md) or link a design note.

```sh
mise install        # Node 26 and pnpm 12
pnpm install
pnpm dev            # SvelteKit docs at http://localhost:4173
pnpm docs:build     # metadata, block pages, and the static site
pnpm --filter docs check:published  # after docs:build, test demos against the released package
pnpm docs:preview   # serve apps/docs/dist on port 4173
pnpm e2e            # Playwright on Chromium, Firefox, and WebKit
pnpm e2e:consumer   # pack blessing-ui and check the Svelte size budgets
pnpm test           # workspace tests
pnpm typecheck      # workspace type check
pnpm --filter blessing-ui build
pnpm lint           # ESLint for Svelte components and runes
pnpm lint:package   # publint checks the built package
pnpm format:svelte  # format changed .svelte files with Prettier
pnpm format:check   # check changed .svelte files without writing
pnpm format         # Oxfmt and format:svelte
```

The Svelte formatter includes staged, unstaged, and new files. To check all changes since a commit, run `pnpm format:check <commit>`. CI compares the files with the base of the pull request or the previous push.

ESLint checks the library, demos, blocks, and docs islands. `eslint-suppressions.json` records existing violations by file and rule. When you fix one, run `pnpm lint --prune-suppressions` and include the smaller list in your change.

Core tests use Node by default. Add `// @vitest-environment jsdom` to a test file if it needs browser APIs.

Use the [design specification](design/README.md) for components, blocks and documentation. See [DESIGN.md](./DESIGN.md) for the earlier design principles and roadmap.

## Writing standard

All prose in this repository follows ASD-STE100 (Simplified Technical English), Issue 9. The official dictionary is free at asd-ste100.org. The `simple-english` plugin implements the rules. No tool can guarantee compliance, so read each text again before you commit it.

The rules cover these items:

- The README, `CHANGELOG.md`, `DESIGN.md`, and `e2e/README.md`.
- The pages in `apps/docs`.
- Commit messages, pull request descriptions, and code comments.

Follow these rules:

- Procedural text: use the imperative mood. Write one instruction per sentence and 20 words at most.
- Descriptive text: use simple tenses and the active voice. Write 25 words at most per sentence and one topic per paragraph.
- Put the condition before the command: "If the build fails, read the log."
- Use "make sure that" for `check`, `verify`, `confirm`, and `ensure`. Use "configuration" for `config`, `settings`, and `options`.
- Use the modals can, will, and must. Do not use `should`, `would`, `may`, `might`, or `could`.
- Do not use contractions, semicolons, or em-dashes.
- Define a concept term at its first use. Do not define product names.
- Use American spelling.

Do not apply the rules to code, identifiers, commands, file paths, quoted errors, product names, marketing copy, or generated files. Do not rewrite a whole page for style alone. If you change a paragraph, make that paragraph comply.

The `release` workflow cuts the release notes from the `CHANGELOG.md` heading that starts with `## <version> `. Keep that prefix. Do not put an em-dash between the version and the date in new headings.

## Credits

Blessing UI takes its look from saenai.tv. It uses the WAI-ARIA patterns, WCAG 2.1, and methods such as the squarified treemap and the Luhn check. Svelte, SvelteKit, Vite, Vitest, Playwright, axe-core, and other tools build and test it. The [credits page](https://ui.blessing.id/design/credits/) names each one, with links and what it is for.

If a change uses something from an external party, add it to the credits page (`apps/docs/design/credits.md` and `apps/docs/id/design/credits.md`) in the same change. This covers a package, a tool, a font, a method, a standard, a design, or a project that you compared with.

## License

Copyright © 2026 DanceInTheFake. Code and design are [MIT](LICENSE).

The name of the anime that this project takes its look from, its characters, and its artwork belong to their respective owners. This license does not cover them. Blessing UI is an independent fan project. See the [story](https://ui.blessing.id/design/story/).

We checked component coverage against the lists of [shadcn/ui](https://ui.shadcn.com/) and [PrimeVue](https://primevue.org/). Every component is an independent implementation. The library uses nothing from either project. Both names belong to their owners.
