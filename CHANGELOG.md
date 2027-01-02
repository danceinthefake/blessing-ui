# Changelog

## Unreleased

### Added

- The docs have Indonesian versions of the component guides, block guides, block previews, demos, API reference, and search.
- Docs readers can adjust an Excerpt example, copy it, open it again, and download it as a Svelte reading list.
- The docs tell a reader when the browser blocks a copy, and let the reader try again or select the text.
- The label packs have new entries for copy failures, file read failures, password strength, omitted JSON entries, and revision summaries.
- The label packs have new entries for the audio position, the divider name, and the puzzle instruction.

### Fixed

- `BlessForm`, `BlessCsvImport`, and `BlessPlaceSearch` ignore a late result after the reader makes a newer choice.
- Copy controls report success only after the clipboard write succeeds. After a failure, they tell the reader how to continue.
- Selected items stay visible in forced colors. The compact palette control has a name, and password status text has more contrast.
- `BlessLightbox` and `BlessCopyButton` follow the Expression and motion settings. Components no longer play two entrance effects.
- Many small controls now meet the touch and pointer target sizes. Narrow calendar days and some small data marks stay smaller.
- Keyboard focus stays on a useful control after changes to carts, reports, grids, chips, quizzes, and rules.
- A reader can clear a `BlessRating` score by touch or with Space.
- `BlessSheet` ignores a delayed close event after it opens again.
- Footnote and index jumps keep the target in view. Card links are separate from card actions.
- In narrow containers, calendars keep seven days in one row, and `BlessEventCalendar` can show a dated agenda.
- Narrow editors, converters, code fields, and tables keep their controls and values in reach.
- `BlessInplace` no longer opens the editor again when the reader saves with Enter.
- The rule and return examples show the saved values, not `[object Object]`.
- `BlessMindMap` keys its screen reader outline by position, so repeated labels cannot collide.
- The titles of `BlessInvoice` and `BlessPayslip` no longer overlap the next line.
- Block pages reserve the preview height, so the page does not move when a preview loads.
- `BlessPagination` keeps focus on the chosen page. Previously, focus sometimes moved to the next page number.
- `BlessDataView` and `BlessSearchResults` move focus to the start of a new page.
- `BlessFileBrowser`, `BlessSteps`, `BlessPromptLibrary`, `BlessPosterRow`, and `BlessNavigationMenu` keep focus on a useful part after a choice.
- An open drawer in `BlessLayout` or `BlessStage` makes the page behind it inert and returns focus when it closes.
- `BlessEmojiPicker` shows fewer cells in a row where full targets do not fit, and it keeps one Tab stop after a search.
- The controls of the collection components meet the touch and pointer target sizes. Menus and page lists wrap on narrow screens.
- The current page number and the prompt button use the ink of the accent. Search and sort fields have a visible edge.
- The current page, section, and filter stay visible in forced colors and without color.
- A long `BlessNavigationMenu` panel scrolls on a short screen, so that the last links stay in reach.
- Reduced motion now wins over a duration that a wrapper sets. `tokens.css` sets the zero values on each element.
- The Billing block shows one filled button when an invoice is overdue.
- Seek bars, carousel dots, dividers, grips, and note tools now meet the touch and pointer target sizes.
- `BlessSlider` and `BlessMiniPlayer` keep their tracks visible in forced colors.
- A narrow `BlessMiniPlayer` moves its controls to a second row, so the track title keeps its room.
- `BlessResizable` and `BlessSliderCaptcha` take their default names from the label pack, so they follow the language.
- A `BlessResizable` drag moves the divider by as much as the pointer moves. A press beside the line no longer jumps.
- `BlessSliderCaptcha` accepts Home and End, and a missed try stays marked until the next one.
- `BlessStickyBoard` keeps notes inside a narrow board, raises the focused note, and keeps focus after a removal.
- The form examples name their actions "Create account" and "Save profile".
- The controls that show or hide information meet the touch and pointer target sizes. A new shared sheet, `reveal.css`, gives each disclosure a chevron.
- `BlessReadMore` and `BlessBubble` keep their toggle on screen after they fold long text.
- `BlessMarquee` brings a link with keyboard focus fully into view. Its Play button starts the line at once.
- With reduced motion, `BlessMarquee` and `BlessPriceTicker` wrap all items. Before, they cut off some items.
- When reduced motion hides the Pause button, its focus moves to the marquee.
- The time bars of `BlessRunTrace` use one scale for all depths.
- `BlessSplash` is a native modal dialog, so focus does not move to the page behind it.
- `BlessReasoning` stays open at the end of a stream if focus is in its text.
- `BlessWebhookLog` keeps focus on the row after the retry button goes away. The page no longer scrolls sideways at 320 pixels.
- `BlessRunTrace` and `BlessToolCall` wrap long names and summaries. Before, a narrow panel cut them.
- Error text and data marks in these components have more contrast. Forced colors keeps bars, dots, and time lanes visible.
- A disabled `BlessFieldset` no longer fades its toggle, which stays active.
- The meters and charts, such as `BlessGauge` and `BlessGantt`, mirror in a built application with `dir="rtl"`. Before, some builds did not mirror them. A part with its own `dir` follows that direction.
- The Replay button of the `BlessSplash` example works.

### Changed

- The default `rowHeight` of `BlessGantt` is 44 pixels. Before, it was 36 pixels.
- The default height of `BlessUptimeBar` follows the target size: 32 pixels with a mouse and 44 pixels on touch.
- A complete `BlessLabelsFull` pack needs the new label entries. A partial pack keeps the English text.

## 0.17.0 — 2026-12-30

### Added

- Choose Continuity, Composition, Dialogue or Narration with `provideExpression` and `useExpression`. Components and copyable blocks accept `expression` and `expressionMotion` independently. System reduced motion takes priority over Expression cues.
- `BlessApprovalFlow` accepts `embedded` so a parent can present a single review for the current reviewer. Group reviews keep their history.
- `--bless-color-field-edge`: the edge color of a field. It shows 3:1 or more on bg, surface, and surface-2 in every mood (WCAG 1.4.11).
- `--bless-badge-ink`: the share of the text color in the text of a soft badge. It is 40%, and 55% in the golden hour mood.
- `apcaContrast`: the APCA lightness contrast (Lc) of a text color on a background.

### Fixed

- MessageScroller shows the Latest action immediately when the system requests reduced motion.
- At 320 px, the Trip forecast wraps days into rows and Timesheet shows the full task beside its removal action. Payslip columns can shrink to the available space. The Timesheet example renders the sample week before the browser starts.
- Removable chips, dismiss buttons, breadcrumbs, suggestions, tree rows, code actions and ScrollTop follow the shared touch minimum. CodeBlock keeps short file names readable in a narrow header.
- `BlessControlChart` keeps its data table available to screen readers without creating an extra scroll region.
- The docs code tabs and copy buttons use block sources from the published release.
- `BlessButton` ignores a press that began while the control was disabled or loading, even if it becomes available before release. A fresh press still works.
- Night mood: muted text, danger text, info text, and the accent text of five palettes now reach APCA Lc 60 on the surface. Before, they reached Lc 39 to Lc 58, although they passed WCAG 4.5:1.
- Soft `BlessBadge` text reaches APCA Lc 60 on its own wash over bg, surface, and surface-2 in every mood and palette.
- `derivePalette`: accent text also reaches APCA Lc 60 in every mood, so a custom palette does not bring back faint text on Night.
- Fields show a 3:1 edge. Before, the edge was about 2.3:1. This applies to `BlessInput`, `BlessTextarea`, `BlessSelect`, `BlessCombobox`, `BlessDatePicker`, `BlessTimePicker`, `BlessInputNumber`, `BlessInputGroup`, `BlessInputTags`, `BlessInputOTP`, `BlessCascadeSelect`, `BlessTreeSelect`, `BlessPromptInput`, and the `BlessCommand` search row.
- Pointer targets are 32px or more: the `sm` size of `BlessButton`, the rows of `BlessTree`, and the copy button of `BlessCodeBlock`. Before, they were 24px to 30px.
- Spacing stays on the 4px grid in `BlessBadge`, `BlessKbd`, and `BlessTree`.

### Changed

- Components load list, chart and voice animations as needed. If your own markup uses those helpers, import `blessing-ui/tokens.css` once in your app entry.
- A unit test applies the `blessing-ux` audit rules to the tokens and the component stylesheets. Off-grid spacing that exists now is listed in the test. A new value off the grid fails the test.

## 0.16.0 — 2026-12-18

### Added

- `BlessGherkin` and `tokenizeGherkin`: display Gherkin scenarios with sans-serif prose, monospace keywords, copy button, and `BlessTable` examples support.
- `BlessPageNav`: previous and next document navigation links with optional chapter code pills.
- `BlessExcerpt`: clamped rich-content card with inline expand and focused `BlessModal` reader mode, with Indonesian labels in `labelsId`.
- `derivePalette`, `paletteCss`, and `BLESS_MOOD_SURFACES`: derive WCAG 2.1 AA accent palettes from a single petal hex color across Daylight, Golden hour, and Night.
- `BlessListItem`: add the `badgeColor` prop.
- `BlessMarkdownPreview`: add editorial, studio, and story preview modes.

### Changed

- The published docs build comes from the SvelteKit docs kit. The docs package no longer depends on VitePress.

### Fixed

- `BlessToggleGroup`: round only the outer corners of grouped toggles and mix the shared border between active adjacent toggles.
- `BlessKbd`, `BlessModal`, `BlessTable`, and `BlessNovelBox`: fix keycap wrapping, modal body scrolling, table header alignment, and static novel box chevron styling.
- `BlessScatterChart`: keep the scatter dot fill on plot marks.

## 0.15.0 — 2026-12-16

### Breaking

- `blessing-ui` is a Svelte 5 package from this version. It needs Svelte 5.25 or later, and it does not work in a Vue app.
- If you use Vue, stay on 0.14: `pnpm add blessing-ui@^0.14`. The Vue library gets no new versions on npm.

### Added

- Svelte 5 is the primary library in `packages/svelte`. The npm name stays `blessing-ui`.
- Vue 0.14 stays frozen in the repository in `packages/vue`. It does not gain features, and it is not on npm as a separate package.
- The docs site is VitePress in `apps/docs`. It covers 442 components and 48 blocks.
- The `blessing-ui` command copies a Svelte block into a Vite app or a SvelteKit app.
- `BlessInputTags`: `labels` (`added`, `removed`) gives the text that a screen reader hears, with Indonesian text. Before, it was English only.

### Fixed

- The docs use the 0.14 VitePress theme again. The home page, controls, component examples, and blocks run Svelte 5.
- Component styles load after the styles of the parts they use. This keeps link buttons aligned in both individual imports and the full stylesheet.
- `BlessInputNumber`: the field keeps the typed text while it has focus, so a person can delete and type after a decimal point. Before, "1.5", Backspace, "6" gave 16, and a second point gave NaN.
- `BlessQueryBuilder`: a number field keeps the typed text in the same way. Before, "1.5", Backspace, "6" gave 61.
- `BlessMeasureConverter`: an empty field shows no result, and `amount` keeps its last number. Before, `amount` became an empty string.
- `BlessDateTimePicker`: a cleared time keeps the date. Before, the date went away too.
- `BlessCombobox`, `BlessCommand`, `BlessInputTags`, `BlessPlaceSearch`, `BlessEmojiPicker`, `BlessChatHistory`, `BlessSpreadsheet`, `BlessFilterBar`, and `BlessMention`: Enter that confirms a word of an input method (Japanese, Chinese, Korean) does not select, add, or save.
- `BlessRangeCalendar`, `BlessScheduler`, `BlessStories`, and the tabs of `BlessCodeBlock`: the left and right arrow keys follow the reading direction in a right-to-left page.
- `BlessPlaceSearch`: a late result does not open the list after a choice, Escape, or blur, and a late result for older text does not show. Arrow Up from the field goes to the last result.
- `BlessCombobox`: Enter on a disabled option does nothing. Before, it created a new option. The "Create" text comes from `labels.create`, with Indonesian text.
- `BlessDataTable`: the title of the column menu, the page size choices (`labels.perPage`), and the name of a row with no header cell (`labels.row`) come from `labels`, with Indonesian text. One row is "1 row".
- `BlessDataTable` and `useDataTable`: Date values sort by time. Before, they sorted by the name of the weekday. When a filter leaves fewer pages, the table goes to the last page. Before, it showed an empty page.
- `BlessSpreadsheet`: a click on another field while a cell is in edit mode keeps the focus on that field. Before, the sheet took the focus back.
- `BlessSavedForm`: the last change is saved when the form goes away before the save delay ends.
- `BlessTimer`: it runs when `running` is true from the start, and a new `phases` array with the same content does not reset it.
- `BlessUploader`: a cancelled or failed upload ignores later `progress`, `done`, and `fail` calls. A file under 1 KB shows its size in bytes.
- `BlessCsvImport`: column names in all scripts match correctly. Before, two names with no Latin letters always matched.
- `BlessOpeningHours`: it says "today" only when the place opens later today. Before, it also said "today" for the same weekday one week later.
- `BlessRecurrencePicker`: the first end date is today in the time zone of the person. Before, it was the UTC date.
- `BlessCronInput` and `blessCronNext`: a day field that starts with `*`, for example `*/2`, must match together with the other day field, as in cron.
- `BlessQuestionnaire`: an empty `questions` list shows nothing. Before, it caused an error.
- Charts: a scale whose end is below its start does not freeze the page, for example a `BlessBulletChart` with a negative value.
- `BlessTimePicker` and `BlessAvailabilityGrid`: a `step` of 0 or less does not freeze the page.
- `BlessCountUp`: the first frame does not show a number below zero.
- Copy buttons: when the browser refuses the older copy command, no hidden field stays on the page.
- Docs: the prompt library page shows the field syntax `{{name}}`. Before, the name was missing from the text.
- Docs: the API tables of `BlessDataTable` and `BlessQuiz` show all props, slots, events, and labels.
- `BlessDataTable`: a change of `rowKey`, `searchKeys`, or `server` after the first render reaches the table. Before, the table kept the first values.
- `BlessTreeSelect`: the field names its tree with `aria-controls`.
- `BlessDatePicker`, `BlessCascadeSelect`, and `BlessShortcutRecorder`: the trigger button has no `aria-invalid`, because ARIA does not support it on a button. The error text stays linked through `aria-describedby`.
- `BlessArtifactPanel`: the scroll box of plain text is a region with the name of the artifact.
- `blessing-ui`: the package exports `contrastRatio`, `hexToRgb`, `luminance`, and `wcagLevels` again. The Svelte port had lost them.
- `blessing-ui`: the package contains its README and LICENSE files.
- Docs: the guide pages, the design language page, and their Indonesian copies show their live demos and Svelte code again. The code uses runes, snippets, and callback props, not the Vue API.
- Docs: the Indonesian install page describes the Svelte package. Before, it described the Vue package and the Nuxt module.
- Docs: the theme maker and the bundle size pages work. The bundle size table comes from the packed Svelte package.
- Docs: links between pages and to headings work. Before, 803 relative links went to pages that do not exist.
- Docs: the `/components/` and `/blocks/` overview pages are back, and the social preview card says "Svelte 5 component library".
- Docs: demos keep their first style rule. Before, a literal `\n` in a `style` attribute made the browser drop it.
- `blessing-ui`: the package exports the same names as 0.14 again: 355 types and helpers, for example `BlessDataColumn`, `BlessTreeNode`, `evaluateFormula`, `parseCsv`, and `loadPeaks`. `BlessQueryGroup` is the query type again, as in 0.14. The internal parts `BlessMenuList`, `BlessOrgChartNode`, `BlessQueryGroup`, and `BlessTreeItem` are not exported.
- `BlessDataTable`: in server mode, `onstate` runs one time at mount and one time for each change. Before, it ran two times.
- `BlessInfiniteScroll`: a change of `disabled` sets the finished state in both directions, as in 0.14. Before, the "done" content showed at mount when `disabled` was true, and it stayed after `disabled` became false.
- `BlessCouponInput`: the status text changes only when the applied code changes. Before, it also spoke the code at mount.
- `BlessTimeTracker`: the task field shows the task of a running timer, also one that starts outside the component.
- `BlessOnboardingChecklist`: the checklist writes to storage only after a change. Before, it also wrote at mount.
- Blocks: the booking, checkout, files, help, onboarding, sign-in, orders, product, podcast, search, and trip blocks react to a change only, as in 0.14. Before, some took the focus when the page loaded.
- Blocks: the filter of the members table and the state picker of the states block work. The table remove action works. Before, it stopped with an error.
- Blocks: the deck picker of the study block, the order picker of the warehouse block, and the priority picker of the support block work again.
- Blocks: in the chat block, only Enter (without Shift) sends. In the help block, the back link does not change the address to `#top`.
- Docs: in the inplace demo, only Enter closes the editor. Before, each key closed it.
- Docs: the checkboxes of the bulk action bar demo work. The pull-to-refresh demo does not refresh when the page loads. The theme maker preview shows the new colors.
- Docs: the demos and blocks pass a type check.
- Docs: the chosen mood stays when the browser reports a color scheme change while a page unloads. Before, Night could change to Daylight on the next page.

## 0.14.0 — 2026-11-28

### Added

- `BlessQuiz`: the `before` slot shows material above the choices, for example a code sample. The `answer` event gives the index of each checked question and whether it was right, and `question` gives the index that shows now.
- `BlessDataTable`: `columnMenu` and `footer` (both `true` by default) drop the "Columns" menu and the row count with the pager.

### Fixed

- `BlessBadge`: the soft badges (accent, badge, danger, info) mix a quarter of the text color into their text, so it holds at least 5:1 on its own tint in every mood and palette. Before, it was 3.7:1 to 4.4:1.
- `BlessBanner`: a `BlessButton` link inside a banner keeps its own text color. The banner's link rule made the outline button text the same color as its fill (1.1:1).
- `BlessHeatmapCalendar`: the first column has no month name when the next month starts within two columns. Before, the two names overlapped, for example "Nov" and "Dec".
- `BlessDataTable`: when the table scrolls sideways, its scroll box is a region that takes keyboard focus. Its name is the `caption`, or the new `labels.table` ("Table", Indonesian "Tabel"). Before, a keyboard could not scroll a wide table with no focusable cells.
- `BlessDataTable`: the "Columns" button, the row count, and the selected count come from `labels` (`columns`, `rows`, `selected`), with Indonesian text. Before, they were English only.
- `BlessProgress` and `BlessCircularProgress`: the track is a tint of the ink. Before, it had the surface color, so it did not show on a card.
- `BlessCombobox` and `BlessTimezonePicker`: Tab leaves the field, and an empty field clears the value. Before, Tab moved the focus into a long option list, so the old value stayed.
- `BlessToaster`: the alert role of a danger toast is inside the list item. Before, it was on the `li`, so the list had a child that is not an item.
- Docs: the scroll box of the `BlessInfiniteScroll` demo takes keyboard focus.

## 0.13.0 — 2026-11-25

### Changed

- Full Unified v3 sweep across the library, blocks, and docs: scoped global `--bless-skew` on attention strictly to `.bless-lean` plates so pills, checkboxes, sliders, and underline fields stay upright; replaced all 35 `--bless-hover-opacity` rules with AA-safe hover fills or lifts; aligned all 10 underline form fields to flat `0px` hairline borders; brought `--bless-font-serif` and borderless surface elevation to editorial components (`BlessArticleHeader`, `BlessPullQuote`, `BlessSection`, `BlessTestimonials`, `BlessKnowledgeArticle`, `BlessEmpty`) and showcase blocks; refreshed `og.png`, hero captures, all 48 block previews, and EN/ID guides (`fonts`, `conventions`, `dark-mode`, `tokens`, `rtl`, `credits`, `brand`).

- Revamp 2026-11 Revision 2 (Unified v3 · Lively), step 3: upgraded VitePress docs theme (`HomeBrochure`, `Eyecatch`, `custom.css`, `config.ts`) and English/Indonesian design guides to the Unified v3 sky-ribbon hero with notched neutral sakura petals, outline role chips, quiet italic watermarks, Newsreader + Plus Jakarta Sans webfonts, ink `-10deg` `UI` navbar tag, un-skewed AA buttons, and `BlessNovelBox` with its neutral 5-petal emblem medallion.
- Revamp 2026-11 Revision 2 (Unified v3 · Lively), step 2: core component polish — `BlessButton` is now an un-skewed tactile pill (`30px` / `36px` / `44px`) with AA-safe tone-shift + lift hover (no `0.6` fade or pill skew); `BlessInput` uses a flat `0px`-radius manuscript underline; `BlessCard` defaults to borderless elevated `surface`; `BlessBadge` defaults to `variant="soft"` tinted wash pills (`solid` and `outline` opt-in); `BlessTabs`, `BlessSwitch`, and `BlessChip` retire hover opacity washout and pill skew (`BlessChip` adds `variant="outline"` role chips); and `BlessNovelBox` upgrades to a frosted translucent frame with `--bless-font-serif` dialogue and an optional circular portrait medallion (`avatar`, `emblem`, or `#portrait` slot).
- Revamp 2026-11 Revision 2 (Unified v3 · Lively), step 1: refined tokens in `tokens.css` — sunlit porcelain Daylight (`#F6F1EE` → `#FFFEFD`), warm backlit Golden hour (`#F6E7D4` → `#FFF9F1`), starry cobalt Night (`#111525` → `#1C2136`), three-voice typography (`--bless-font-sans`, `--bless-font-serif`, `--bless-font-mono`), frosted glass and tinted art-shadow tokens (`--bless-color-surface-glass`, `--bless-shadow-art`), and AA-safe hover tokens (`--bless-hover-opacity: 1`, `--bless-color-hover`, `--bless-hover-lift`, `--bless-ease-spring`, with hover lift zeroed under reduced/calm motion). Covered by `src/tokens.test.ts` across all 3 moods × 6 palettes.
- The revamp of 2026-11, step 3: the docs site and design documentation. The eyecatch bands and dark uppercase page strips are replaced by a wide hero frame with abstract neutral art drawn from each mood's palette (sky gradient, light leak, drifting petals) and a quiet sentence-case volume line. The docs home showcases `BlessNovelBox` and a live mood/palette stage, removes hard accent offset shadows, uses soft corners on VitePress chrome, loads Roboto 500/600, and puts `BlessThemeToggle mode="group"` in the nav bar for Daylight, System, Golden hour, and Night.
- The revamp of 2026-11, step 1: the tokens (DESIGN-LANGUAGE.md, "Revamp 2026-11"). The colors are warm paper and a violet-black ink, measured from the frames of the anime. Corners are soft, and buttons and the round parts (avatars, switches, chips) are round. Floating things cast a soft shadow tinted with the ink, in place of the hard accent plate. The type scale is larger, labels use weight 600 in sentence case, and the tracking is gone. To get the old labels back, set `--bless-label-case: uppercase`. To get square plates back, set the four radius tokens to 0.
- The dark theme is now Night, a violet night paper with a faint top edge on raised surfaces.

### Added

- The revamp of 2026-11, step 2: `BlessIcon` ships a built-in set of 29 drawn icons (`name` prop, `blessIcons`, `BlessIconName`) on a 24px grid with a 2px round stroke, while keeping the default slot for custom SVGs. Core controls (`BlessThemeToggle`, `BlessModal`, `BlessSheet`, `BlessAlert`, `BlessBanner`, `BlessToaster`, `BlessChip`, `BlessAudioPlayer`, `BlessMiniPlayer`, `BlessPagination`, `BlessCalendar`, `BlessRangeCalendar`, `BlessDatePicker`, `BlessCombobox`, `BlessCarousel`, `BlessLightbox`, `BlessCropper`, `BlessCommand`, `BlessFileInput`, `BlessInplace`, `BlessMenuList`, `BlessSplitButton`, `BlessScrollTop`) now render drawn icons instead of Unicode characters.
- `BlessNovelBox`: the visual-novel text box with a leaning speaker plate, typed lines with screen-reader text, instant/calm/reduced-motion support, and an optional `interactive` button to finish typing or advance to the next line. Found by blessing.id.
- A third mood, Golden hour: `data-theme="golden"`, `useTheme().set("golden")`, and a fourth button in `BlessThemeToggle mode="group"`. The Indonesian pack names it "Senja".
- Tokens: `--bless-radius-pill`, `--bless-font-weight-medium`, `--bless-shadow-sm`, `--bless-edge`, `--bless-label-case`, and the abstract art of each mood, `--bless-light` (a light leak) and `--bless-sky` (a sky gradient).

- `BlessGrid` has `fill`. It keeps the empty columns of a row (`auto-fill`), so one card in a list keeps the width of a column. Before, the one card stretched over the whole row. Found by blessing.id.

### Fixed

- A single `BlessCombobox` can be cleared: empty text, then leave the field or press Esc, and the value becomes `undefined`. Before, the old choice came back, so a time zone could not go back to none. A pick from the list after empty text still keeps the pick. Found by blessing.id.
- `BlessHeatmapCalendar` takes its words from `labels` and from the label pack. Before, "Less", "More", "in … weeks", and "on" stayed English, and the unit always got an English "s". An Indonesian page showed "2 lagus". The Indonesian pack (`labelsId`) has the words. A unit test covers it. Found by blessing.id.

## 0.12.1 — 2026-11-22

### Fixed

- The npm package ships the shared `sr.css` and `chart.css`. Before, the build dropped them. Thus the hidden screen-reader text showed on the page, for example "(opens in a new tab)" after a `BlessLink`. The plain SVG charts had no axis and grid styles. The postbuild step links each file to the modules that use it and adds it to `blessing-ui.css`. A unit test (`src/shared-css.test.ts`) covers it. Found by blessing.id.
- A link with `download` stays a plain `<a>` when the app provides `blessLinkKey`. Before, `BlessButton` and the other link components gave an in-app path to the router, and the router cannot download a file. Found by blessing.id.

## 0.12.0 — 2026-11-22

### Added

- Tickets, Article, and Timesheet blocks. Tickets finds the best seats side by side in a zone, takes a seat that someone took first off the order, and turns paid seats into tickets. Article numbers inline notes in order, builds its table of contents from the headings, and shows the reading time. Timesheet splits each day into normal hours and overtime, pays overtime by the Indonesian rules, and locks a week that went to approval.
- Study, Support desk, and Find a time blocks. Study brings cards back by Leitner boxes: a card that you know at the first try waits longer, and a missed card comes back tomorrow. Support desk orders the tickets by the nearest deadline and counts the time limits in open hours only. Find a time shows when everyone is free and lists the best times for the meeting length.
- Status page, Podcast, and Warehouse blocks. Status page shows the state of each part from its open incidents, 30 days of uptime, and the past incidents, and sends the changes by email. Podcast starts each episode where you stopped, and its chapters and transcript seek the player. Warehouse picks an order by scan, takes a shipped order off the stock, adds a delivery by barcode, and sends the low items to the supplier.
- Assistant, Developers, and Calendar blocks. Assistant streams a reply with its plan, its tool call, and its sources, and a reply can be stopped and tried again. Developers shows a new API key in full only once, accepts only a public https webhook address, sends a failed delivery again, and logs each change. Calendar shows repeating events in a time zone you pick, keeps each event in the zone it was made in, and says what a new event overlaps.
- `BlessLink`, `BlessGrid`, and `BlessLanguageSwitcher`. Link is always underlined, and an external link says that it opens a new tab. Grid gives at most `columns` columns, never narrower than `min`. LanguageSwitcher is a native select, or a list of links with `href`, and each language name is in its own language.
- Billing, Search results, and Orders blocks. Billing shows the plan, the usage, the card, and the invoices, pays an overdue invoice, and says what to remove before a move to a smaller plan. Search results has filters with counts, sort, pages, and a better spelling for a misspelled word. Orders opens an order by its link, cancels it before it ships, and returns items within 30 days of delivery.
- Profile, File manager, and Booking blocks. Profile has Follow that undoes itself when the server refuses. File manager opens folders, searches, uploads, renames, and deletes. Booking picks a service, a day, and a free time, and goes back to the times when someone took the time first.
- Checkout, Product page, and Landing page blocks. Checkout goes from the address to the delivery time to the card, and each step says what is missing. Product page picks a color and a size against the stock and adds to the cart. Landing page has a hero, logos, features, numbers, quotes, and an FAQ.
- Site header and site footer blocks, in a new Site frame group. Run `npx blessing-ui add header footer`, then put them in the `header` and `footer` slots of Layout. The header moves its links into a sheet on a phone. The footer has a newsletter signup with an offline `api.ts`.
- Eyecatch: the anime title card from the docs site, as a component. It has a kicker, a large thin title, a big number, and an accent slash that wipes in on first view. Found by blessing.id, which needs it for its sign-in and launcher banners.

### Changed

- `useScrollSpy` also takes its ids or selector as a ref or a getter, and observes the new sections when the value changes. Before, it read them once at mount, and sections that loaded later needed a `:key` workaround. `BlessToc` passes its `items` this way, so a table of contents that loads late follows the page.
- `BlessFlashcards` emits `answer` with the card, the answer, and whether it was the first try. New `cards` start a new round, so cards that load after the first render show. Found by the study block.
- The Inbox block reads mail in `BlessEmailView` and replies in `BlessEmailComposer`. Reply to all leaves the reader out and names each person once. Before, Reply did nothing.
- `BlessAudioPlayer` has `v-model:time` and `v-model:playing`. Write the time to seek, also before the audio loads. Write `playing` to start or stop it. New `tracks` load at once, and a new source goes on playing if the old one played. Found by the podcast block.
- Blocks use the new components. The footer has `BlessLanguageSwitcher`, `BlessLink` for its links, and `BlessGrid` for its columns. These now drop from three to two to one on a narrow screen. Sign in uses `BlessLink`, so its links are no longer in the accent color. Billing, Checkout, Dashboard, Landing page, Pricing, and Settings use `BlessGrid` in place of their own grid CSS.
- All SFCs, the `vue` code samples in the README and the docs, and the docs pages put the blocks in the order template, script, style. In a docs page, the page text is the template, so `<script setup>` goes at the end. `pnpm docs:pages` and `pnpm docs:blocks` make new pages in this order. A unit test (`src/sfc-order.test.ts`) keeps the order. The output of the library build does not change.

### Fixed

- `BlessEventCalendar` shows the time of an event in the text color of the event. The muted time failed the contrast check on a tinted event, for example on a day outside the month. Found by axe on the calendar block.
- Components that pick a first item at mount now follow data that loads later. `BlessContactForm` picks the first topic, `BlessEligibilityCheck` starts at the first question, and `BlessPaywall` picks a plan when the plans come after the first render. Before, they stayed empty.
- `BlessPlaceSearch` shows the name of a place that the parent sets after mount, for example a saved address. `BlessTimeTracker` shows the task of a timer that the parent starts, for example from another device.
- `BlessLiveBlog` shows the first updates to load at once. Before, updates that came after mount all waited behind the "new updates" button, and the blog looked empty.
- `BlessEmailComposer` shows the Cc field when a new draft comes with Cc addresses, for example a reply to all. Before, the addresses were hidden behind "Add Cc". Found by the Inbox block.
- The trip block used `--bless-space-5`, a token that does not exist, so its parts had no gap.
- HeatmapCalendar opens at the newest week when it is wider than its box. Before, a phone showed the oldest weeks first. Found by the new Profile block.
- OpeningHours shows "Closed" in ink on today's row. Before, muted text on the gray row of today was under 4.5:1 on a day the place is closed.
- NewsletterSignup underlines its privacy link. Before, only the color set the link apart from the muted line around it, at less than 3:1. Found by the new footer block.
- RelativeTime counts a new `value` from the time now. Before, a component that a list reused for a newer value kept its old "now" and said, for example, "in 1 second". Found by blessing.id.
- ThemeToggle and PaletteToggle read the label pack, so `provideLabels(labelsId)` gives them Indonesian names ("Tema", "Palet warna"). Each has a new `labels` prop: ThemeToggle `theme`, `light`, `system`, `dark`, and `darkTheme`, and PaletteToggle `palette`. The `label` prop still wins over both. Found by blessing.id.

## 0.11.0 — 2026-11-20

### Added

- Three blocks: Community (a social feed with polls, reactions, and people to follow), Project (a board and a timeline with sharing), and Bank (an account with a transfer that asks for a PIN).
- Three more blocks: Course (a lesson path, a lesson video with notes, and a quiz that opens the next lesson), Health (vitals, medicines, sleep, habits, and a doctor visit to reschedule), and Trip (weather, clocks, and a map for a city that you search).
- The last three gap blocks: Help center (search, results by kind, and articles with their own link), Smart home (scenes, a floor plan, a thermostat, and batteries), and Station (a work order, a counter, instructions, a quality check, and a reason when the line stops).
- The Blocks page has six groups and a preview on every card. Dashboard, Chat, Settings, and Onboarding have a mock `api.ts`, Dashboard has a period switch with a loading state, and Inbox has an empty state. `vue-tsc` now checks the blocks.
- `npx blessing-ui add <block>` copies a block into `src/features/` (Nuxt: `app/features/`), with the sibling blocks that it imports. It keeps a folder that exists unless you add `--force`, and it names the extra packages to install. `npx blessing-ui list` shows the blocks. The package now ships the block sources in `dist/blocks/`.
- Components catalog page (Volume 02): every component in its group as a card with its one-line summary. The Components link in the top bar opens it. The volumes follow the top bar: Guide 01, Components 02, Blocks 03, Design 04.
- Theme maker (Guide, Theming): pick one petal color and get a palette block for your CSS. The page derives the six accent tokens and the dark text cut, shows the contrast of each against the accent contract, and previews the palette in the site theme.

### Fixed

- SleepChart and ControlChart shrink to a narrow column in a grid. Before, they kept the 640px width of their first measure.
- ComparisonTable, Gradebook, HabitTracker, Heatmap, and RoomBooking keep their hidden screen-reader text inside their scroll box. Before, that text made the whole page scroll sideways on a phone.
- Tooltip text wraps at its 240px width also inside a parent with `white-space: nowrap`, for example a nav bar. Before, the text ran out of the tip.
- Docs: the title band on top of the Guide, Blocks, and Design pages plays its wipe once. Before, it showed, went blank, and played again (a flicker).
- Docs: a page change swaps the page at once, and what is in view shows at once. Before, the content went blank and faded in (View Transitions API), the old and the new sidebar showed on top of each other, and the title band, cards, page strip, and demos played an entrance: a flicker. In Firefox, a font file that loaded late (Roboto symbols, Noto Sans JP slices) also blanked the text for a moment. The docs no longer load Noto Sans JP and warm the Roboto symbols subset when idle.
- Docs: code comments and inline code in links reach 4.5:1 in both themes. Before, Shiki's comment gray was 4.1:1 (light) and 3.2:1 (dark) on the code box. Links in a tip box use the info text color (4.5:1); before, they were 3.4–3.7:1.

### Changed

- The docs site opens in light mode on a first visit. The theme switch keeps the choice of the visitor.
- `dist/blessing-ui.css` has no comment before each component, so it is 3 KB gz smaller (82.3 KB). Apps that bundle the library see no change.

## 0.10.0 — 2026-11-19

### Added

- The Nuxt module takes `blessingUi: { components: false }` to turn off the auto-import. The tokens and `NuxtLink` stay.
- `useFloating` returns `style`: bind it on the floating element. It has the CSS anchor properties where the browser supports them, or `left` and `top`. The `facing` option marks a part on the edge that faces the anchor.

### Breaking

- Built-in words move into the `labels` prop. For example, `closeLabel` on Modal is now `labels.close`, and a label pack can now set it. This covers ActionSheet, Alert, AlertDialog, Attachment (`errorText` is `labels.error`), AudioPlayer, Banner, BottomTabs, Bubble, Carousel, Chip, Combobox, ConfirmPopup, DataTable (`searchLabel`), DatePicker, Drawer, FileInput, Gallery, InfiniteScroll, Inplace, JsonViewer, MessageScroller, Modal, Pagination, PasswordInput, PickList (`sourceLabel`, `targetLabel`), PullToRefresh, Sheet, SignaturePad, Splash, SplitButton, SplitView, Stage, Steps, and Toaster. The new key is the old prop name without `Label`. The Indonesian pack has all of these words.
- Corner positions use the reading direction: `top-right` is now `top-end`, `top-left` is `top-start`, `bottom-right` is `bottom-end`, and `bottom-left` is `bottom-start`. This changes `position` on Indicator, Watermark, ScrollTop, and Toaster, and `watermarkPosition` on Section. In RTL, these corners and the speed dial go to the other side.
- MessageScroller emits `reachTop` and `atBottom`. In a template, `@reach-top` still works.
- RecordHeader takes `color` in place of `tone`, and `text` in place of `neutral`.
- Inplace takes `dismissible` in place of `closable`.
- The end events are all `finish`: `done` on Confetti, ReadingProgress, Splash, and Uploader, and `complete` on InputOTP, OnboardingChecklist, PickingList, and PinPad are now `finish`.
- Booleans name what they turn on: Reactions takes `addable` (default `true`) in place of `noAdd`, and ApiKeyField takes `regenerable` (default `true`) in place of `noRegenerate`.
- `BlessMenuList` is no longer exported. BlessDropdownMenu uses it inside.
- The Nuxt module and the resolver no longer register the internal parts BlessMenuList, BlessOrgChartNode, BlessQueryGroup, and BlessTreeItem.

### Changed

- Floating panels use CSS anchor positioning where the browser has it: Combobox, DatePicker, DropdownMenu, Mention, NavigationMenu, Popover, Tooltip, and Tour. CSS places and flips them, with no scroll listeners. Other browsers, the context menu, and a `boundary` keep the JS placement. Tooltip and Popover also need `container-type: anchored`, so that the arrow follows a flip.
- The docs home page is now a brochure: chapters like a light novel, with eyecatch bands between them and a next-episode preview at the end. It uses the real components and the motion layers.
- The landing pages of the guide, the blocks, and the design open with an eyecatch band and a grid of cards. The guide has a new overview page.
- Each docs page has a slim eyecatch over its title, and a page change wipes the content in. A Calm switch in the nav turns on calm motion for the whole site.
- The docs code blocks use a light theme with enough contrast.

## 0.9.0 — 2026-11-18

Motion in three layers, like the series that the library is named for: a soft base on every appearance, a game text box for the parts that talk, and opt-in flair for the comedy beats. Content now arrives, lists stagger, charts draw, and lists that reorder slide. Controls, fields, layout, and text stay still until someone engages them. See the [motion](https://ui.blessing.id/guide/motion) guide. The motion is on by default. If you want less, set `data-motion="calm"`. Reduced motion in the system still turns all of it off. The library still has no dependencies. No component API is removed or renamed.

### Added

- Motion tokens: `--bless-ease-soft`, `--bless-ease-snap`, `--bless-ease-pop`, `--bless-duration-enter`, `--bless-duration-voice`, `--bless-duration-flair`, `--bless-rise`, `--bless-focus-blur`, `--bless-stagger`, `--bless-wipe`, and `--bless-flair`.
- Global keyframes `bless-enter`, `bless-voice`, `bless-pop`, and `bless-shake`, for your own components too.
- `data-motion="calm"` on any container: a short fade, with no travel and no flair.
- `data-flair` on any container: chosen things pop, and invalid fields shake.
- The `bless-stagger` class: the items of a list arrive one after another.
- The classes `bless-appear`, `bless-arrive`, and `bless-move`, for a `<TransitionGroup>` around a list that reorders.
- Chart motion: the keyframes `bless-grow` and `bless-draw`, and the tokens `--bless-duration-draw`, `--bless-grow`, and `--bless-draw`.

### Changed

- Popovers, menus, pickers, alerts, and banners rise out of a soft focus when they appear.
- Dialogs, toasts, tooltips, tours, and coachmarks wipe up from their bottom edge.
- Feeds, timelines, search results, inboxes, and grids of cards stagger their items.
- Bar, histogram, Pareto, and waterfall bars grow from the baseline. Scatter dots pop. Line and sparkline lines draw. The donut ring opens.
- Message bubbles and the typing indicator wipe up. Tool calls, reasoning, and artifact panels rise in. AgentPlan steps, Suggestions, and Thread comments stagger.
- More charts and meters move: bars grow, round charts open from their middle, the radar area grows, the control chart line draws, and grids of cells rise in. 18 more collections stagger, and 54 content components, such as cards, receipts, and panels, rise in. Controls, fields, layout, and text stay still until someone engages them.
- DataTable rows, Kanban cards, Sortable and PlayQueue items, and OrderList items stagger on the first load, and slide to their new places when you sort, drag, or move them. Give a `rowKey` for the slide.
- Tab panels, Stepper steps, and open Collapsible and Accordion content arrive with the base layer. Field error messages rise in. Switch, Checkbox, and Radio snap into place. Progress bars and rings fill with a long soft ease.
- The `bless-pop-in` and `bless-modal-in` keyframes are gone. If your CSS used them, use `bless-enter` and `bless-voice`.

## 0.8.0 — 2026-11-17

A hundred and nineteen new components, 437 in all, for finance, commerce, communication, social, health, smart home, content, media, ERP, operations, productivity, education, developer tool, utility, search, government, marketing, and AI assistant sites. Every part that the site types page names is now a component. They come from the new [site types](https://ui.blessing.id/design/site-types) page, which sorts websites and apps into 18 groups and lists the parts that each group needs. The library still has no dependencies. The Indonesian label pack covers all 263 components that read a label pack. No API is removed or renamed.

### Added

- `BlessBalanceCard`: the balance of an account with a hide button, the change over a period with a sign and a word, and a slot for actions.
- `BlessTransactionList`: payments in and out grouped by day with the total of each day, a sign on every amount, a category, and a pending tag.
- `BlessPriceTicker`: prices that scroll in a marquee with a Pause button, each with the change as an arrow, a sign, and a percent.
- `BlessOrderBook`: the bids and asks of a market in a table, with the best prices next to the spread, running totals, and depth bars.
- `BlessCurrencyConverter`: an amount in one currency and its value in another from your rates, with a swap button, the rate for one unit, and a live result.
- `BlessBudgetBars`: the money spent against the budget for each category, with what is left or over in words, a striped full bar when over, and a total row.
- `BlessPaymentSchedule`: the payments of a loan from the principal, the yearly rate, and the months, with the principal, interest, and balance of each month, paid rows, and totals.
- `BlessPrice`: a price with the old price struck through, the percent off, one sentence for screen readers, and a unit price.
- `BlessProductCard`: a product with an image, a linked name, a rating read in words, the price with a sale, a badge, sold out, and an add button named after the product.
- `BlessCartDrawer`: the cart in a side sheet with quantity buttons and a field kept between 1 and max, remove, the subtotal, and a checkout button.
- `BlessWishlistButton`: a heart toggle named after the product, filled when saved, with a count and a status message after each click.
- `BlessFacetFilter`: catalog filters as fieldsets of check boxes with counts, empty options off, a price range, and clear buttons for one facet and for all.
- `BlessStoreLocator`: stores nearest first with a search, open or closed in words, hours, directions and call links named with the store, and a radio to pick one.
- `BlessDeliveryPicker`: a delivery day and a time window as two radio groups, with the fee or Free on each window, and full windows and days turned off.
- `BlessOrderHistory`: past orders with the status as a mark and a word, up to three item pictures read as a list, the total, and view and buy-again actions named with the order number.
- `BlessReturnRequest`: a return form with check boxes for the items, a quantity menu, a reason, a note, a live refund, and an error that says what is missing.
- `BlessConversationList`: conversations with an avatar, the last message, the time, an unread count read in words, online and typing states, and the open one marked.
- `BlessReadReceipt`: sending, sent, delivered, read, and failed marks for a message, with words for screen readers, who read it, and retry.
- `BlessEmailView`: an email with the subject, the sender, recipients by name that expand to addresses, a plain text body or a slot, attachments, and actions.
- `BlessEmailComposer`: To and Cc as tag inputs with an address check, a subject, a message, and send and discard events.
- `BlessCallScreen`: video tiles from a slot or the avatar, muted and speaking in words, and mute, camera, share, and leave controls.
- `BlessContactPicker`: a search over people with recent contacts first, check boxes or radios, and the chosen people as chips that remove.
- `BlessPostComposer`: a post box with a count of characters as people see them, up to four images with previews, a poll of two to four choices, and a post event.
- `BlessStories`: rings of people with new or seen stories, and a modal viewer with a timer, progress bars, pause, buttons and arrow keys, and a seen event.
- `BlessFollowButton`: a follow toggle named with the person, a short count of followers with the reader, and a status message after each click.
- `BlessTrendList`: topics that people talk about now as an ordered list with a category, a linked topic, and a short count of posts.
- `BlessReportDialog`: a report form in a modal with reason radios, a note, an error for no reason, a fresh form on each open, and a thank-you.
- `BlessGroupCard`: a group with a cover, public or private in words, a short member count, member faces, and a join or ask-to-join button named with the group.
- `BlessForumTopics`: forum topics with pinned ones first, pinned, solved, and locked as a mark and a word, tags, short counts, and the last post.
- `BlessVitalsPanel`: body readings with the unit, the normal range, a state as a mark and a word, and a bar that shows where the value falls.
- `BlessMedicationSchedule`: the doses of the day grouped by time, a check box for each, late doses in words, and a count of the doses taken.
- `BlessWorkoutLog`: sets of an exercise with weight and reps fields, the matching set from last time, done boxes, the volume, and add and remove.
- `BlessSleepChart`: a hypnogram of one night with a row for each stage, hour ticks across midnight, and the time in each stage as text.
- `BlessBodyMap`: a front body outline with 13 parts as keyboard check boxes, a filled dashed state, and a line that names the chosen parts.
- `BlessAppointmentCard`: a visit with a date block, the full date for screen readers, the person, the place or a video call, the status as a mark and a word, and actions.
- `BlessDeviceTile`: a device with a switch named with it, on, off, or offline in words, the room, and the main reading, or no switch for a sensor.
- `BlessThermostat`: a knob for the target temperature, the room temperature, step buttons, heat, cool, auto, and off modes, and a status line.
- `BlessFloorPlan`: the rooms of a home as buttons on a grid with a count of devices and how many are on, and a slot for the open room.
- `BlessSceneButtons`: scene buttons that set many devices at once, with the running scene pressed and a status after each start.
- `BlessBatteryLevel`: a battery meter with the percent, charging and low states in words, and the name of the device for screen readers.
- `BlessRuleBuilder`: an automation rule with a trigger, conditions, and actions in native menus, rows to add and remove, a sentence that reads the rule, and save.
- `BlessArticleHeader`: the top of an article with the topic, a title at the heading level you choose, a summary, the author, dates in time elements, and the reading time.
- `BlessShareBar`: a share button for the Web Share API after mount, copy link with a status, and your own share links.
- `BlessRelatedArticles`: a titled block of article cards with one link each, an image, the topic, and the reading time.
- `BlessFigure`: an image in a native figure with a caption or a slot, a credit that can link, and normal, wide, or full width.
- `BlessPullQuote`: a big quote in a blockquote with quote marks in the style of the language, the speaker and role in a caption, and start or center.
- `BlessLiveBlog`: timed updates with pinned and key ones marked, new updates held behind a button with a status, and a live tag.
- `BlessPaywall`: a faded free preview, plan radios, a subscribe event, and a sign-in link for readers who already pay.
- `BlessPosterRow`: a titled row of poster links that scrolls with snap points, buttons that turn off at each end, and tall, wide, or square posters.
- `BlessEpisodeList`: the episodes of a season with a picture that plays, a progress bar and words, the length, a two-line summary, and the current one.
- `BlessPlayQueue`: the track that plays now and the next tracks in a sortable list, with play and remove buttons named with the track, the total time, and clear.
- `BlessMiniPlayer`: a small player with the track, play and pause, previous and next, a native seek slider read in words, and a docked mode.
- `BlessLyrics`: the lines of a song with the current one marked from the position, a box that keeps it in the middle, and lines that seek.
- `BlessContinueWatching`: a row of items with the place where the viewer stopped as a bar and in words, one link per card, and a remove button named with the title.
- `BlessRecordHeader`: the top of a record page with the code, the title at the level you choose, a status word with a mark, key facts as a description list, and an actions slot.
- `BlessCsvImport`: a CSV import with an RFC 4180 parser, columns matched to your fields by name, a preview, skipped rows, and an import event.
- `BlessAuditLog`: who changed which record and when, the action as a mark and a word, and each field with the old value struck and the new value.
- `BlessInvoice`: an invoice with the parties, the dates, the lines, a subtotal, tax by rate, the total, paid, the amount due, the status in words, and print styles.
- `BlessTicketView`: a help desk ticket with the customer, the priority in words, a status menu, the thread with internal notes marked, and a reply or note box.
- `BlessSlaTimer`: the time left on a service promise with a bar, at risk and overdue states in words, met, and the clock of the reader after mount.
- `BlessLineItemEditor`: editable rows of products with quantity, unit, price, discount, and tax, fields named with their line, add and remove, and live totals.
- `BlessJournalEntry`: debit and credit lines with an account menu, one side per line, totals in cents, a balance status, and post only when balanced.
- `BlessStockLevels`: stock for each item with the free amount, a reorder point, out, low, and in stock as a mark and a word, the worst first, and a low filter.
- `BlessBillOfMaterials`: a tree of parts that opens and closes, the quantity each and in all for the units to build, and the cost of the raw parts.
- `BlessSkuField`: a field for a barcode scanner that checks GS1 numbers with their check digit, or takes your own SKUs in upper case, and emits scan on Enter.
- `BlessUnitConverter`: an amount in one unit of measure and its value in another, a swap, a live result, and the split into whole units.
- `BlessDocumentStatus`: the chain of states of a document with done, current, and next in words, the time of each, a button to the next state, and a stopped end.
- `BlessPayslip`: a payslip with the employee, the period, earnings and deductions as tables with totals, and the net pay.
- `BlessWorkOrderCard`: a work order with the product, a named progress bar of done against target, the station and due time, the state as a mark and a word, and buttons for the state.
- `BlessProductionCounter`: good and scrap counts with big touch buttons, the target with a bar, the yield, undo of the last taps, and a status after each tap.
- `BlessMachineBoard`: a board of machines with the state as a mark, a word, and an edge, the time in it, the job, a summary, and the machines that need help first.
- `BlessOeeGauge`: overall equipment effectiveness on a gauge with zones from the goal, the three parts as bars, and the lowest part named.
- `BlessDowntimePicker`: the reason for a stop as big radio tiles, unplanned and planned groups, a note, and a save event.
- `BlessWorkInstructions`: the steps of a job one at a time with a picture, a caution box, a step bar and count, big back and next buttons, focus on each step, and finish.
- `BlessQualityCheck`: pass or fail checks as big radios and measures that pass inside their limits, verdicts in words, a summary with the result of the unit, and submit.
- `BlessControlChart`: a Shewhart control chart in SVG with the mean and control limits, out-of-control points as diamonds, a caption with the count, and a hidden table.
- `BlessShiftHandover`: notes from one shift to the next with key facts, issues by level in words that you close, a count of open issues, and a take-over button.
- `BlessPickingList`: items to pick in walk order by location, scans that count through the SKU field, wrong and extra scans in an alert, hand counts, and a complete event.
- `BlessMarginComments`: the parts of a document with their comments in the margin, a box to add one, and a named landmark for each margin.
- `BlessShareAccess`: the people with access to a file and their role, an email invite, general access for the link, and a copy button.
- `BlessMindMap`: a central idea with branches on two sides in SVG, colored main branches, and the tree as hidden nested lists. Credits Tony Buzan.
- `BlessTimeTracker`: a timer for the current task, entries grouped by day with totals, delete buttons, and a time zone prop for server rendering.
- `BlessRoomBooking`: rooms and half hours of a day as a table, booked times with stripes, picks that extend in a room, a status line, and a book event.
- `BlessFileBrowser`: the files and folders of one folder as a grid or a table, natural sort with folders first, sizes and dates by locale, and a path to go back.
- `BlessCourseCard`: a course with the picture, the teacher, the lessons, the length, the level, and the progress, with a link over the whole card.
- `BlessGradebook`: scores by student and assignment, missing work, student and class averages, a mark under the pass line, and number fields to edit.
- `BlessAssignment`: the instructions, the due date, a file hand-in, the state in words, and the grade with feedback.
- `BlessCertificate`: a certificate of completion in the shape of an A4 page that scales with its width and does not break on paper.
- `BlessLessonVideo`: a lesson video with captions and notes at points in time that move the video back to that point.
- `BlessTerminal`: shell output with a prompt, errors with a bar and words for screen readers, a history on the arrow keys, and a run event.
- `BlessApiEndpoint`: one endpoint of an API with the method, the path with marked parameters, a table of parameters, an example request, and a tab for each response.
- `BlessDeployList`: the deploys of a project with the state as a shape and a word, the live deploy, the short hash, and rollback and deploy-again actions.
- `BlessCommitList`: the commits of a branch grouped by day with the author, the line changes in words for screen readers, and a copy button for the hash.
- `BlessRequestInspector`: one HTTP request and its response with the status class in words, the time and the size, the headers, and bodies with JSON indents.
- `BlessMapPins`: web map tiles in Web Mercator with pins as buttons, drag, zoom buttons and keys, arrow keys to move, and the tile credit. Credits OpenStreetMap.
- `BlessRouteSteps`: the turns of a route with an arrow for each turn, distances in meters or kilometers, the total, and the current step.
- `BlessWeatherForecast`: the weather now with key facts and the next days with icons, words for screen readers, rain chances, and a range bar.
- `BlessMeasureConverter`: an amount in one unit of length, mass, volume, or temperature in another, with exact factors and unit names from Intl.
- `BlessPlaceSearch`: a combobox that searches places with your async function after a short wait, results with the address and the distance, keys, and a status line.
- `BlessSearchResult`: one result with the address as parts, the title link, and the search words marked in the title and the snippet.
- `BlessSearchResults`: a results page with the range and the count, a sort, facets on the side, results with marked words, pages, a suggestion, and tips for no results.
- `BlessAzIndex`: a list in groups by first letter without accents, a sticky bar of letters to jump, and a group for other signs.
- `BlessKnowledgeArticle`: a help article with contents, the date of the last change, the reading time, paragraphs from plain text, a helpful question, and related links.
- `BlessSavedForm`: a long form that saves a draft in localStorage after a short wait, offers to go on with it, saves at once on request, and deletes it on send.
- `BlessCheckAnswers`: the answers of a form in groups with a change action for each, empty answers in words, and a statement to agree to before sending. Credits the GOV.UK Design System.
- `BlessApplicationStatus`: the reference, the state in words, the steps done, now, and to come with their dates, an action with a link, and what happens next.
- `BlessEligibilityCheck`: questions one at a time that lead to an outcome, an error without a choice, focus on each new step, a way back, and a result event.
- `BlessDocumentChecklist`: the documents of a request with a state as a mark and words, the reason for a rejection, upload and replace buttons, and a count of the required documents.
- `BlessLogoCloud`: the logos of customers or partners in a grid, gray until the pointer or the focus is on a linked one, with names as alt text.
- `BlessFeatureGrid`: the features of a product with an icon slot, a level 3 title, and a short text each, in a grid of up to four columns.
- `BlessTeamGrid`: the people of a team with a photo or initials, a level 3 name, the role, a bio, and links named with the person.
- `BlessContactForm`: a contact form with errors linked to their fields, the focus on the first wrong field, a hidden field for bots, and sending, sent, and error states.
- `BlessPortfolioGrid`: work in a grid with filter buttons made from the kinds, a count in a status line, and cards that link.
- `BlessArtifactPanel`: a side panel for a document that the model writes, with versions to step through, a writing state, copy, download, and close.
- `BlessContextChips`: the files and pages that go with a message as chips with the kind in words, a detail, remove buttons named with the label, and an add button.
- `BlessRunTrace`: the steps of an agent run as an indented tree with the status in words, bars on a shared time line, times, and input and output that open.
- `BlessPromptLibrary`: saved prompts with a search, tag buttons, a text box for each field, a live preview, and a use event.
- `BlessAnswerCompare`: two answers side by side with blind sources until the vote, four vote buttons, the better answer marked, and a thank-you line.
- `BlessTokenCost`: the input, cached, and output tokens of a request with their prices per million, the cost of each, and the total, with small costs that keep three digits. 437 components in all.

## 0.7.0 — 2026-11-16

Eighty new components, 318 in all: more charts, parts for an assistant and its agents, media and reading parts, a shop, social parts, parts for developers and admins, time and habits, events, settings forms, marketing pages, design tools, teamwork, and learning. The library still has no dependencies. The Indonesian label pack covers all 150 components that read a label pack. No API is removed, but three components have new CSS class names: see "Changed" below.

### Changed

- `BlessRelativeTime` now has the class `.bless-reltime`, not `.bless-time`. The old class was also the class of `BlessTimePicker`, so a page with both components put the border of the time field on each relative time.
- `BlessRangeCalendar` now uses `.bless-rangecal` and `.bless-rangecal__*`, not `.bless-range*`. The old classes were also the classes of the `BlessRange` slider, and the two components changed the look of each other.
- `BlessSplitButton` now uses `.bless-splitbtn` and `.bless-splitbtn__more`, not `.bless-split*`. The old root class also took the layout of `BlessSplitView`.
- If your CSS targets one of the old classes, change it to the new class.

### Fixed

- `BlessTooltip` renders its tip as a `span`, not a `div`. A tooltip in a paragraph made the HTML not valid, and the browser cut the paragraph, so server rendering and hydration did not agree.

### Added

- `BlessCandlestick`: candles for the open, high, low, and close of each period. A rise is hollow and a fall is filled, and a table reads the numbers to screen readers.
- `BlessSunburst`: a tree of parts as rings around the total, with the same nodes as `BlessTreemap`. Children use a lighter shade of their parent, and a table reads each path to screen readers.
- `BlessDumbbell`: two values for each row, such as before and after, as a hollow dot and a filled dot joined by a line. A table reads the change of each row to screen readers.
- `BlessWaffle`: parts of a whole as a grid of 100 squares, one for each percent, with a legend that shows the share and the value of each part.
- `BlessReasoning`: the reasoning of a model in a panel that folds. It is open while the model thinks, closes at the end, and says how long the model thought.
- `BlessSources`: the sources of a reply as a numbered list with the site and a snippet. Each item has an id, so a mark in the reply with the `bless-source-mark` class links to it.
- `BlessMessageFeedback`: good and bad marks, copy, and retry under a reply. A bad mark opens a short form with reasons and a note.
- `BlessContextMeter`: a small ring that shows how full the context window is. A click opens the tokens of each part and the free tokens.
- `BlessTranscript`: lines of text with times that follow the time of the media. A click on a time seeks, and the box keeps the current line in view.
- `BlessChapterList`: the chapters of an episode with the start and length of each. The current chapter is marked with a line that grows as it plays, and a click seeks.
- `BlessWorldClock`: the time now in several time zones, with the day compared with the reader, the UTC offset, and a dark plate for night hours.
- `BlessReadingProgress`: a thin bar that fills as the reader scrolls an article or a box, with the minutes left from the count of words.
- `BlessReactions`: emoji reactions with counts. A click adds or removes the reaction of the reader, and a button opens `BlessEmojiPicker` for a new one.
- `BlessActivityFeed`: events of a team with a person, an action, and a time, newest first in groups by day, with `BlessAvatar` and `BlessRelativeTime`.
- `BlessLeaderboard`: ranked rows with shared places for equal scores, the move since last time, and the row of the reader, which shows even below the limit.
- `BlessSpreadsheet`: a grid of text cells with arrow keys, a selection, edit by typing, and copy and paste as tab text, so data moves to and from a spreadsheet app.
- `BlessPyramid`: back-to-back bars for two groups on each row, on one scale, with a legend and a table for screen readers.
- `BlessRadialBar`: rings in one circle that fill to the share of each goal, with a legend that shows the share, the value, and the max.
- `BlessStreamgraph`: stacked areas around a center line, to show how a mix changes over time, with a legend and a table for screen readers.
- `BlessPareto`: bars from high to low with a line for the running share of the total. A dashed line marks the cut, and the bars after it are lighter.
- `BlessModelPicker`: a select for a model, with a note, marks for speed and cost, and tags, on top of `BlessListbox` in a popover.
- `BlessAgentPlan`: the steps of an agent, each waiting, running, done, failed, or skipped, with an icon for each state, the progress, and the running step read aloud.
- `BlessChatHistory`: past chats in groups by age, with search, rename in place, and delete, for the sidebar of an assistant.
- `BlessVoiceInput`: a microphone button that turns speech into text with the Web Speech API, with a ring that follows the loudness. `BlessAudioRecorder` now shares its level meter with it.
- `BlessOrderSummary`: the lines of an order, then the subtotal, discount, shipping, tax, and total, with `Intl` money in any currency.
- `BlessCouponInput`: a field for a discount code. Your server checks it, then the field changes to a chip with the saving and a remove button, or shows the error.
- `BlessShipmentTracker`: the five steps of a delivery with dates, a line that fills, the latest update of the carrier, all updates in a fold, a problem as an alert, and the tracking number.
- `BlessVariantPicker`: the options of a product, such as size and color, as native radio groups with swatches, and sold-out values crossed out.
- `BlessReviewSummary`: the average stars with one decimal, the count, and a bar for each star level that filters the reviews.
- `BlessProfileCard`: a person with a cover, an avatar, a bio, short counts, and a follow toggle.
- `BlessApiKeyField`: a secret key, hidden to its start and last four letters, with show, copy, and a new key behind a confirm.
- `BlessWebhookLog`: sent events with the status in a word and a dot, the time, the request and reply bodies in a fold, and a retry button on failed rows.
- `BlessBumpChart`: the rank of each series at each step as lines that cross, with the names at the end and a hover that fades the other lines.
- `BlessLollipop`: a thin stick with a dot for each category, with the value after the dot, an optional sort, and one item in its own color.
- `BlessVenn`: two or three circles that overlap, with the count of each part worked out by inclusion and exclusion, and a table that names each part.
- `BlessRoseChart`: a polar area chart: wedges of equal angle whose area follows the value, for cycles such as months or hours.
- `BlessCodeTabs`: one command in tabs for pnpm, npm, yarn, and bun on top of `BlessCodeBlock`. Blocks of one group keep the same tab on the page and on the next visit.
- `BlessSpoiler`: text hidden under a blur, out of reach of screen readers and the keyboard, until a click shows it, in a line or as a block.
- `BlessFootnotes`: numbered notes at the end of an article, with `BlessFootnoteRef` marks in the text that link down to each note and back.
- `BlessGlossary`: a term in a line of text with a dotted line, whose meaning shows in a `BlessTooltip` on hover and focus.
- `BlessRecurrencePicker`: a rule that repeats, with native fields, day buttons, an end, the rule in one sentence, and `toRRule` for the iCalendar form.
- `BlessOpeningHours`: the hours of each day of the week with closed days, two shifts, and shifts past midnight, and an Open now line in the time zone of the place.
- `BlessHabitTracker`: a grid of days for each habit with native check boxes, the streak back from the last day, and a name for each check.
- `BlessQuotaUsage`: the limits of a plan as meters, with the use in words, and a warning near the end and at the limit.
- `BlessSeatPicker`: a map of seats in rows with gaps, zones with prices, free, taken, and chosen seats, a total, and arrow keys over one tab stop.
- `BlessTicket`: an event ticket with the details, a tear line with notches, and a stub with a `BlessQrCode` and the code.
- `BlessRsvp`: going, maybe, and not going as toggle buttons with counts that include the reader, and the faces of some people who go.
- `BlessCountdownBanner`: a `BlessBanner` with the days, hours, minutes, and seconds left to an event, Live now at the start, and the date of the start for screen readers.
- `BlessSlopeChart`: two columns, such as before and after, with a line for each item. A rise is solid and a fall is dashed and gray.
- `BlessBeeswarm`: each value as a dot on one axis, moved aside by a greedy swarm so no dots overlap, with groups and a summary table.
- `BlessMarimekko`: bars whose width is the share of all and whose parts are shares of the column, with a legend and a table.
- `BlessPictogram`: a count as rows of icons where one icon stands for a fixed number, with a part icon for the rest and a key line.
- `BlessConsentBanner`: a cookie consent bar with accept, reject, and a switch for each category, with required categories always on and the choice kept in the browser.
- `BlessNotificationPrefs`: a grid of events by channel with native check boxes, and a box for each column that is on, off, or mixed.
- `BlessAddressFields`: address fields whose order and names follow the country, with country names from `Intl.DisplayNames` and the right `autocomplete` values.
- `BlessPresetRange`: a date range with common presets or your own, next to `BlessCalendar` in range mode, with the range in words.
- `BlessTestimonials`: quotes with a name, a role, an avatar, and stars, in a grid or one at a time with buttons.
- `BlessFaqSearch`: questions and answers in native folds, with a search that keeps the matches, opens them, and marks the words.
- `BlessComparisonTable`: features by plan with checks, dashes, and values, group rows, a highlighted plan, and a header that stays at the top.
- `BlessNewsletterSignup`: an email field and a button with a native check of the address, a loading state, the server error, a thank-you, and a privacy line.
- `BlessPermissionMatrix`: roles by permissions as native check boxes in groups, with a box for each role and a locked role that has every permission.
- `BlessFeatureFlags`: flags with a `BlessSwitch`, the key, a note, the environment, and the share of users that get each flag.
- `BlessIncidentTimeline`: the updates of an incident newest first, with the impact and the state as words, the affected parts, and an edge color that follows the state.
- `BlessSystemStatus`: the parts of a service with a mark and a word for each state, and one status line that takes the worst state.
- `BlessRangeChart`: floating bars from a low to a high value for each row, with an optional mark such as the average.
- `BlessChordDiagram`: groups around a circle with ribbons for the flows both ways between them, laid out after d3-chord, with a table of the full matrix.
- `BlessParallelCoordinates`: each item as a line across several axes, each with its own scale, with a legend and a table.
- `BlessSmallMultiples`: a grid of small line charts on one shared scale with the last value of each. `BlessSparkline` gets `min` and `max` for it.
- `BlessContrastChecker`: two colors in, the WCAG 2.1 contrast ratio and the AA and AAA levels out, with `contrastRatio` and `wcagLevels` as functions.
- `BlessPaletteViewer`: the shades of each palette with the value, copy on click, and the contrast on white and black with an AA mark.
- `BlessIconPicker`: a grid of your icons as path data, with a search on names and keywords, as a native radio group.
- `BlessTypeScale`: a specimen of the font sizes with the measured size and line height, the text tokens of the library by default.
- `BlessStickyBoard`: sticky notes on a board that you add, type in, color, delete, and move by drag or with the arrow keys.
- `BlessTaskList`: tasks with native check boxes, an assignee, a due date that says late, subtasks with a count, and done tasks at the bottom.
- `BlessApprovalFlow`: the steps of a request with approvers and their decisions under an all or any rule, and Approve and Reject for the reader when it is their turn.
- `BlessVersionHistory`: saved versions newest first with the author, the time, a summary, and the change counts, a current tag, and a restore button on older versions.
- `BlessQuiz`: questions with native radio choices, a check after each answer with the right choice and the reason, and a score at the end.
- `BlessFlashcards`: cards with a front and a back that the learner shows, then marks as known or again, with the missed cards at the end of the deck.
- `BlessLessonPath`: the lessons of a course as a winding path of nodes, done, current, or locked, with a mark and a word for each state.
- `BlessAchievements`: badges in a grid, earned with the date or not yet earned with a native progress bar, and a count of the earned badges. 318 components in all.

## 0.6.0 — 2026-11-15

Thirty-seven new components, 238 in all: charts in plain SVG, parts for a chat with an assistant, realtime and media parts, booking, and content pages. The library still has no dependencies. The Indonesian label pack covers all 76 components with a `labels` prop. No API is removed, but some CSS class names changed: see "Changed" below.

### Changed

- `BlessGallery` shows its images in the new `BlessLightbox`, so the viewer gets swipe and zoom. The classes of the viewer changed: `.bless-gallery__modal`, `__image`, `__nav`, `__count`, and `__caption` are now `.bless-lightbox`, `.bless-lightbox__image`, `__nav`, `__count`, and `__caption`. Change your CSS if it styles them.
- `BlessColorPicker` shows its presets with the new `BlessColorSwatches`: a radio group, so the arrow keys move between the colors. The class `.bless-color__swatch` is now `.bless-swatches__swatch`, and a preset has `checked`, not `aria-pressed`.
- `BlessPopover` puts a `class` and other attributes on its panel. Before, it dropped them with a warning, because it has two root elements.

### Fixed

- `BlessCropper` loads its image after mount. Before, a server render (Nuxt, VitePress) threw "Image is not defined".
- `BlessTreeSelect` marks the chosen rows in `multiple` mode, and the `BlessCascadeSelect` panel has its intended padding. Both lost the class on their popover.

### Added

- `BlessPresenceCursors`: the live pointers of other people over an area, each with a name tag. Positions go from 0 to 1 across the area, and `move` sends the local pointer in the same form.
- `BlessTypingIndicator`: who is typing now, as a status line under a chat. One, two, and more names each have a sentence, and the dots stop under reduced motion.
- `BlessConnectionStatus`: online, offline, or reconnecting. It reads the browser's state and takes your socket's state, stays quiet while all is well, and says "Back online" for a moment after a problem.
- `BlessLogViewer`: a live log on virtual rows, with ANSI colors that follow the theme, a filter that keeps line numbers, and follow, which keeps the newest line in view until you scroll up.
- `BlessCronInput`: a five-field cron schedule with a field per part, a mark on a part that is not valid, and the next run times in the local date format. `blessCronNext` is exported.
- `BlessKeyValueEditor`: rows of key and value pairs, such as headers or environment variables, with an empty row always at the end. `toggle` turns a row off without removing it, `secret` hides the values, and a key used twice is marked.
- `BlessQueryBuilder`: filter rules (field, operator, value) in nested "all" and "any" groups. The value is plain data that you turn into a query on the server. The operators follow the type of the field.
- `BlessAudioRecorder`: record from the microphone with the native `MediaRecorder`, with live levels, pause, and a player for the recording. `record` sends the `Blob` when it stops. The browser asks for the microphone only when you press Record.
- `BlessCameraCapture`: a camera preview with `getUserMedia`, a switch between cameras, and a photo as a `Blob` with `capture`. The browser asks for the camera only when you press Start, and the camera turns off after the photo.
- `BlessHighlight`: text with the search terms marked by native `<mark>`. Case and accents do not matter, so "cafe" marks "Café", and the text is never HTML.
- `BlessReadMore`: long text cut to some lines, with a button that shows all of it. The button shows only when the text is cut, measured again when the size changes.
- `BlessSankey`: flows between steps as bands in plain SVG, in columns by the longest path, with the chart colors, a hover for each flow, and a table of the flows for screen readers.
- The consumer check caps the whole library at 173 KB gz JS and 48 KB gz CSS (today 157.5 and 43.2). The README had the old total of 64 KB and 27 KB, and it is now correct.
- Accessibility: the `BlessDataTable` resize handle always has a value for screen readers, and the `BlessDock` item and `BlessScheduler` event text now matches their names ("Mail 3", not "Mail3"). axe is clean on every page again.
- `BlessBarChart`: bars for categories in plain SVG, one or more series, side by side or stacked, vertical or horizontal, with round axis steps, a hover for each bar, and a table for screen readers.
- `BlessLineChart`: lines or filled areas for one or more series over a number or a date axis, in plain SVG, with gaps for missing values, a crosshair with the values on hover, and a table for screen readers.
- `BlessDonutChart`: parts of one whole as a ring or a pie in plain SVG, with the total in the center, a legend with each value and share, and a hover for each slice.
- `BlessScatterChart`: points on two number axes in plain SVG, colored by group, with an optional size for a bubble chart, axis names, a hover for each point, and a table for screen readers.
- `BlessBoxPlot`: the spread of values in groups in plain SVG: the box from the quartiles, the median, whiskers to 1.5 × IQR, outliers as dots, and a table for screen readers. You give the raw values.
- `BlessPromptInput`: the text box of a chat with an assistant. It grows with the text, Enter sends (not inside an input method), Shift+Enter adds a line, files go with the message, and the send button becomes a stop button while `busy`.
- `BlessStreamingText`: the reply of an assistant as it comes in, with a caret until `done`, an optional even `pace` between parts, and `aria-busy` so screen readers read the full reply once.
- `BlessToolCall`: one step of an assistant, such as a web search, with its name, a status word and icon (running, done, or failed), and its input and output as text or JSON in a native `<details>`.
- `BlessSuggestions`: ready prompts as a row of chips that wrap or scroll. A click emits `select` with the prompt.
- `BlessEventCalendar`: a month of events in a grid, with whole-day events first, times in the locale format, "+2 more" when a day is full, and buttons for the previous and next month. The events fit `BlessScheduler`.
- `BlessFilterBar`: filters as chips in a row ("Status is Live"), with an editor for each chip, a list of fields to add one, and Clear all. The rules are the same data as in `BlessQueryBuilder`.
- `BlessSelectionToolbar`: a toolbar above the selected text in an area, with actions that get the text and a copy of the range. A click keeps the selection, Tab reaches the toolbar, and Escape closes it.
- `BlessLightbox`: one image from a list in a modal, with arrows, keys, a swipe to the side, and zoom with a drag to move. `BlessGallery` now uses it for its viewer, so the gallery gets swipe and zoom too.
- `BlessHeatmap`: a grid of rows and columns with each cell colored by its value, a legend of the scale, and a real table, so screen readers read each value with its row and column.
- `BlessHistogram`: raw values counted in round bins of equal width, as bars that touch, with the bin edges on the axis and a table of the counts for screen readers.
- `BlessWaterfallChart`: how a start value goes up and down in steps to an end value, with green and red steps, totals from zero, dashed links between bars, and a table for screen readers.
- `BlessBulletChart`: one value against a target and gray bands (poor, fair, good) in one thin bar, with labels that line up across rows, and a meter that says the value, the target, and the band in words.
- `BlessSlotPicker`: the free times of a day as native radio buttons, sorted into morning, afternoon, and evening, with taken slots that cannot be picked and times in the locale format.
- `BlessAvailabilityGrid`: a week of time cells where a drag paints a rectangle free or busy, with a grid that works with the keyboard and says each state in words.
- `BlessBulkActionBar`: a dark bar that slides up when rows are selected, with the count, the actions in a slot, and a clear button. It sticks to the bottom of its box, or of the window with `fixed`, and it speaks a new count.
- `BlessColorSwatches`: a set of ready colors as a group of native radios with names for screen readers and a ring on the picked color. `BlessColorPicker` now uses it for its presets, so the arrow keys move between them.
- `BlessPricingTable`: plans side by side with a monthly or yearly switch, the best saving next to it, prices in the currency and locale format, features with checks, and one featured plan.
- `BlessChangelog`: release notes with a heading per release at a level that fits the page, the date in the locale format, and the changes in the groups of Keep a Changelog.
- `BlessShortcutSheet`: keyboard shortcuts in groups with `BlessKbd` keys, alternatives with "or", `Mod` as ⌘ on Apple devices and Ctrl elsewhere, and a search by words or keys.
- `BlessFileTree`: files and folders from a flat list of paths on top of `BlessTree`, with folders first, an icon for each file type, and the folders of the selected file open. 238 components in all.

## 0.5.0 — 2026-11-15

Four new components, 201 in all, docs in Bahasa Indonesia, an Indonesian label pack, and a bundle size page. No breaking changes.

- Docs in Bahasa Indonesia at [ui.blessing.id/id/](https://ui.blessing.id/id/): the home page and every guide and design page, with a language switch. Component and block pages stay English. The page sweep fails if a new guide or design page has no Indonesian version.
- `BlessDescriptions`: label and value pairs for a detail page, as a native `<dl>`. `columns` sets the most columns, and they stack on a phone. `bordered` puts the pairs in one plate.
- `BlessDateTimePicker`: a date and a time in one field, as `YYYY-MM-DDTHH:MM` in local time. `min` and `max` limit the time only on their own day. `labelsId` has its word.
- `BlessEmojiPicker`: search and pick from 353 common emoji in eight groups, recent ones first. The grid is one Tab stop, and the arrow keys move by row and column. `blessEmojis` is exported, and `emojis` takes your own list.
- `BlessMarkdown`: Markdown text with the library's type. You pass `lexer` from [marked](https://marked.js.org/), a new optional peer, so the library never loads it. The component builds each element itself: raw HTML shows as text, and only safe links and images render. GFM tables and task lists work. 201 components in all.
- Docs: a [Bundle size](https://ui.blessing.id/guide/sizes) page shows the gzipped JS and CSS of each component on its own. The consumer check measures them on every push and prints the ten largest. The install guide had old numbers, and they are now correct.
- The `blessing-ui/nuxt` module now provides `NuxtLink` as the link component, so in-app links navigate on the client with no plugin. A plugin of your own that provides `blessLinkKey` still wins.
- `labelsId`: a complete Indonesian label pack. `provideLabels(labelsId)` switches the words of all 45 components that have a `labels` prop. The `BlessLabelsFull` type helps you write a complete pack for another language, because the typecheck names each word that is missing.

## 0.4.1 — 2026-11-14

Accessibility fixes found by axe-core 4.14 and jsdom 31. No API changes, but some screen reader names now read in a different order.

**Fixes**

- `BlessConfirmPopup` now moves focus to Cancel when it opens. Before, focus stayed on the trigger, because the button was still hidden when the popup tried to focus it.
- Accessible names now contain the text that you see, so voice control users can say it (WCAG 2.5.3, "Label in Name"). A `BlessHotspots` pin is "1. Search", not "Search". A `BlessDock` item with a badge is "Mail 3". The `BlessInfiniteCanvas` reset button is "100%, Reset view". A `BlessScheduler` event is "Standup, 9:00 AM–9:30 AM, Monday, October 12", in the same order as on screen. If you replaced `labels.eventName`, keep the title and the time first.
- `BlessEditor` draws its tool symbols, such as "H1", with CSS. They are icons for the names that screen readers already hear, such as "Heading 1".

**Tooling**

- The dev dependencies are on their latest versions, and the e2e checks use axe-core 4.14. TypeScript stays on 6, because vue-tsc does not support TypeScript 7 yet.

## 0.4.0 — 2026-11-14

21 new components, 197 in all, pinned and resizable DataTable columns, and auto-import for Nuxt and Vite. Every new component has a docs page, tests, and a keyboard path for what the pointer does. Every new component passes axe in light and dark, and its demo hydrates after server rendering. No breaking changes.

**Display and feedback**

- `BlessStat`: KPI tile with a value, a change, and an optional trend line. Only bad news takes a color, and the direction is also text
- `BlessBanner`: page-wide announcement bar. `persist` keeps a dismissed banner away on the next visit
- `BlessNotificationInbox`: bell with an unread count and a panel of notices. Your code owns the list
- `BlessPoll`: one question, then the results with your vote marked
- `BlessUptimeBar`: one segment per period, up, degraded, or down, with the uptime percent as its accessible name
- `BlessAvatarGroup`: overlapping avatars with a `+N` plate that names the rest
- `BlessRelativeTime`: "2 hours ago" from `Intl.RelativeTimeFormat` in a `<time>` element. It stays up to date while the page is open
- `BlessCopyButton`: copies text and says "Copied" to screen readers. `CodeBlock` shares its `copyText` helper

**Navigation and layout**

- `BlessToc`: table of contents that marks the current heading. It builds on `useScrollSpy`
- `BlessAffix`: sticky wrapper with an `offset` and a `stuck` state

**Forms**

- `BlessCardInput`: card number with groups, the brand name, and a Luhn check. `cardBrand`, `formatCard`, and `luhn` are exported
- `BlessDurationInput`: reads `1:30:00` and `1h 30m` and holds seconds. `parseDuration` and `formatDuration` are exported
- `BlessPhoneInput`: country code select and phone number. The value is E.164 text, such as `+628123456789`
- `BlessPinPad`: on-screen number pad for a PIN, with masked squares and hardware keys. It emits `complete`
- `BlessTimezonePicker`: IANA time zone search with offsets from `Intl`. It ships no zone list

**Data**

- `BlessJsonViewer`: any value as an open-and-close tree, on top of `BlessTree`
- `BlessTagCloud`: tags sized by weight, as links or buttons
- `BlessFunnel`: stages with the share that is left at each step
- `BlessRadar`: spider chart with one shape per series
- A Sankey demo on the `BlessChart` page. Unovis has the chart, so there is no new component

**Conversation**

- `BlessThread`: nested comments with folding replies. Past `maxDepth`, replies stop indenting

**Media**

- `BlessWaveform`: audio peaks as bars, with a native range over them to seek. It decodes a `src` in the browser, or takes `peaks` from your server

**Existing components**

- `BlessDataTable`: `pin: "start"` or `"end"` on a column keeps it in view while the table scrolls sideways. `resizable` adds a handle to each header for the pointer and the arrow keys. `v-model:widths` holds the widths.

**Auto-import**

- `blessing-ui/nuxt` is a Nuxt module, and `blessing-ui/resolver` is a resolver for unplugin-vue-components. With either one, you can use a component in a template without an `import` line. `@nuxt/kit` is a new optional peer.

**Fixes**

- With a `v-model` on the parent, two events sent the value from before the change. `BlessInputOTP` `complete` did not have the last digit, and `BlessSignaturePad` `end` sent the old image. They now send the new value.
- `BlessDropdownMenu` dropped a `class` or other attribute that you gave it, and Vue showed a warning. It now puts them on the element that holds the trigger. In `BlessDataTable`, the Columns button now sits at the end of the toolbar.

**Notes**

- The library is now 119.8 KB gz JS and 36.5 KB gz CSS, under the caps of 130 KB and 40 KB.
- Money needs no new component. `BlessInputNumber` formats currency through `format`. `BlessTextarea` already grows with `autogrow`. `BlessBubble` already has reaction chips.

## 0.3.0 — 2026-10-10

12 new components, 176 in all, and a round of hardening across the existing ones. Every new component has a docs page, tests, and a keyboard path for what the pointer does. Every new component passes axe in light and dark. It also passes the end-to-end flows in Chromium, Firefox, and WebKit. No breaking changes.

**New components**

- `BlessSparkline`: tiny inline line, bar or win/loss chart, named with a summary for screen readers
- `BlessConfetti`: canvas burst fired with `fire()`. It is click-through and silent under reduced motion
- `BlessInfiniteCanvas`: pan and zoom surface (drag, Ctrl+wheel, pinch, keys). Children can `inject(blessCanvasKey)`
- `BlessNodeGraph`: draggable nodes and links on the canvas, keyboard linking (L, arrows, Enter), `acyclic`
- `BlessTreemap`: squarified part-to-whole with drill-down and arrow-key navigation
- `BlessCoachmark`: a "new" dot with a bubble, seen once (remembered by `id`)
- `BlessOnboardingChecklist`: first steps with real checkboxes, progress, collapse, dismiss and optional persistence
- `BlessDock`: magnifying icon strip. It is off for touch and reduced motion
- `BlessFormula`: typed calculation parsed without `eval`. It has a live result, exact errors, "did you mean", and variable chips. `evaluateFormula` is exported
- `BlessRangeCalendar`: paint many days by dragging, with keyboard painting
- `BlessAnnotator`: boxes and pins on an image, as fractions of it
- `BlessScheduler`: day or week grid. Drag to create, move, and resize, with overlap lanes

**Existing components**

- `BlessSortable` takes a `group`: lists with the same name trade items by drag or Alt+←/→ (Esc restores every list), with a new `transfer` event. A held grip near the window's top or bottom scrolls the page.
- `BlessKanban`: a held card near the board's edge scrolls it (`useAutoScroll` is exported).
- `BlessCommand`: `recent` puts the items that you chose before at the top while the search is empty (`v-model:history`, `recentLimit`, `persist`). `scopes` lets a leading `@` or `#` narrow the search to one group, with a chip and a hint. Both are off by default.
- **Fix:** `BlessTour` did not hydrate in a server-rendered app (its teleport to `body`). It now renders after mount.

**Wording**

- `labels` on these components, so that buttons, hints, and screen-reader announcements can be written in another language: Sortable, Kanban, Timer, SliderCaptcha, Cropper, ShortcutRecorder, CodeBlock, Gantt, Calendar, InputNumber, DataTable, DataView, OrderList, PickList, Marquee, Uploader, and Editor (by tool key).
- Single strings: `clearLabel` (DatePicker), `dotsLabel` (Carousel), `label` (LoadingBar), `errorText` (Attachment), `removeLabel` (Combobox, FileInput), `pageLabel` (Pagination), and `goLabel` (Steps). DataView and SwipeDeck empty states take `labels.empty`.

## 0.2.0 — 2026-10-03

20 new components, 164 in all. Every one has a docs page, tests, and a keyboard path for what the pointer does. Every one passes axe in light and dark. Every one also passes the end-to-end flows in Chromium, Firefox, and WebKit.

**Direct manipulation**

- `BlessSortable` (and `useSortable`): drag a grip to reorder a list or grid. From the keyboard, use Space, the arrow keys, and Esc
- `BlessKanban`: columns of cards, drag or keys between columns, per-column limits
- `BlessCropper`: crop and rotate an image, export the cropped pixels with `toBlob`
- `BlessHotspots`: numbered pins on an image or diagram with popovers. You can edit the pins
- `BlessSwipeDeck`: judge a stack of cards by swiping, keys or buttons, with undo
- `BlessSliderCaptcha`: slide the piece into the gap (a speed bump, not security)
- `BlessRadialMenu`: ring of actions from a right-click, a long touch or the menu key
- `BlessLoupe`: magnifier over an image by hover, touch-drag or arrow keys

**Time and numbers**

- `BlessCountUp`: a number that counts to its value, or rolls as an odometer
- `BlessTimer`: countdown, stopwatch and interval timer
- `BlessGauge`: zoned meter as a half circle or a bar
- `BlessGantt`: task bars on a day axis with progress, dependency arrows, and a today line. Drag bars to move or resize them
- `BlessHeatmapCalendar`: one square per day, a year of activity at a glance

**Text and input**

- `BlessMention`: `@` and `#` suggestions inside a textarea
- `BlessShortcutRecorder`: press a key combo to record it, with conflict detection (`shortcutFromEvent`, `matchShortcut` exported)
- `BlessDiff`: line diff, inline or side by side, with folding (`diffLines` exported)
- `BlessCodeBlock`: copy button, line marks, and file tabs. Bring your own highlighter
- `BlessMarquee`: ticker without a visible loop point. It pauses on hover, on focus, and with a button

**Layout**

- `BlessMasonry`: variable-height cards packed into columns, in reading order
- `BlessSplitView`: master and detail views with a draggable divider. On a narrow screen it shows one pane at a time

No breaking changes to existing components.

## 0.1.0 — 2026-09-27

First public release.

- 144 Vue 3 components styled only through `--bless-*` custom properties, with `tokens.css` usable on its own
- Native platform first: `<dialog>`, Popover API, `<details>`, native form controls, `Intl` dates
- Accessible defaults, checked with axe on every docs page in light and dark themes, and end-to-end in Chromium, Firefox and WebKit
- ESM and tree-shakable, with CSS split per component. `vue` is the only required peer (`@tiptap/vue-3` is optional, for `BlessEditor`)
- 16 copy-in blocks (sign in, dashboard, inbox, chat, settings and more) in the docs at [ui.blessing.id](https://ui.blessing.id)
