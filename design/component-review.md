# Which control owns the decision?

When someone starts typing a mention, one field receives the text. A frame around both the field and its wrapper suggests a second step. When someone opens a history, choosing a revision and restoring it really are two different decisions. Those actions need room to stay separate.

This is a follow-up to the [component audit](component-audit.md). The [original inventory](component-inventory.html) keeps the task, leading principle and test for each name. Start from the **Review signal** filter. Of its 216 entries, 98 had nested cues, 157 had a target warning and 40 had both. Label was the remaining entry.

## M60 · Follow the visible subject

**Manuscript leads** because a change of appearance must keep the same field, canvas or file in view. Threshold puts the cue on the control that takes input. Exchange leaves a separate place for feedback, such as password strength or upload progress. This applies [one frame per decision](expressions.md#give-each-decision-one-frame) to the component itself.

I compared parent and child animation targets and their rectangles in the default demos at 320 and 1366 CSS px. A shared boundary prompted a check of the component source and the action inside it. The following groups account for all 98 entries. Names omit the Bless prefix.

| Relationship | Decision | Inventory entries |
| --- | --- | --- |
| One editing or viewing surface | Forward both settings to the textarea, input, canvas or file picker. Three wrappers matched their child exactly. PasswordInput also wrapped the meter, which reports a separate result. | Mention, PasswordInput, NodeGraph, Uploader |
| A hint attached to an action | Frame the open hint. Its closed wrapper covered the same rectangle as Export. | Coachmark |
| A group containing choices | Keep the choice reachable on its own. Verify each active item independently of the group when switching by keyboard. | Accordion, AccordionItem, ButtonGroup, ContactPicker, ContextChips, DataView, DateTimePicker, EventCalendar, Fieldset, FloorPlan, InputTags, Pagination, PickList, PickingList, PinPad, PlayQueue, PresetRange, PricingTable, QueryBuilder, RangeCalendar, Scheduler, SplitButton, Stepper, TabPanels, ToggleGroup, Toolbar |
| An action inside a larger task | Keep the subject visible while the action gains focus. Recheck the outcome after the action. A nested pair alone cannot establish completion. | Annotator, AppointmentCard, Assignment, AudioPlayer, AudioRecorder, Banner, BlockUI, CameraCapture, Card, ChatHistory, CountdownBanner, CouponInput, DocumentStatus, EmailComposer, Empty, Excerpt, FaqSearch, FloatLabel, Histogram, IconPicker, Item, KnowledgeArticle, Message, Mockup, NewsletterSignup, OrderSummary, Panel, ProfileCard, QuotaUsage, RecordHeader, SearchResults, ShortcutSheet, Testimonials, Thermostat, Timer, WorkOrderCard |
| Content, marks or separately rendered examples | Keep the information in place. A timestamp, badge or chart may carry another fact without offering another action. Inspect repeated marks and nested rows for distraction during reading. | ActivityFeed, BarChart, BottomTabs, BoxPlot, ColorPicker, Descriptions, EmailView, InfiniteCanvas, InfiniteScroll, LineChart, Link, List, ListItem, Marquee, MessageScroller, OeeGauge, ProductCard, PullToRefresh, ScatterChart, SearchResult, Section, ShortcutRecorder, SidebarNav, Splash, Stage, Table, Tabs, TreeTable, WaterfallChart |
| Conditional surface | The initial focus pass missed these pairs. Check the opened viewer or the enabled step action separately. | Gallery, WorkInstructions |

The same demos exposed a second source of movement. **57 roots** faded, blurred and translated on arrival while an Expression could already draw its own cue. Removing the root entrance left zero such overlaps in the repeat sweep of 446 demos at both widths. Opening a disclosure, reporting a validation error and adding a list item still have their own feedback. Label showed four distinct animation names even though the original static sample distinguished only three treatments.

### The documentation must show the same control

**Threshold leads** for the palette summary. The reader needs to see that it opens. Manuscript keeps the current palette name in the line. Exchange lets the browser turn the disclosure marker and report the expanded state. The preview reset suppressed that marker in both Chromium and Firefox.

The docs now [load the styles of each island and its imports](../apps/docs-kit/src/routes/%5B...slug%5D/+page.server.js) before hydration. The [shell](../apps/docs-kit/scripts/sync.mjs) keeps fonts and page rules. This prevents an old copy of the components from restoring removed animations or shrinking controls. Sparkline's example table now owns its layout. Its ten results include one draw, which both summaries now count.

### Repeat the checks

- [Expression tests](../packages/svelte/src/components/expression.test.ts) switch local settings without replacing the control and check the lifetime of the hint. The new wrapper test failed before the change. All 87 tests in that file passed after it.
- [Section checks](../e2e/sections.mjs) open and close the picker by keyboard. In forced colors the active mark stayed visible across both languages and widths. The native marker followed the closed and open states in Chromium and Firefox.
- The shared docs stylesheet dropped from 122,995 to 41,120 gzip bytes. This measures one file. Individual pages also request their island styles. Homepage screenshots matched at both widths with reduced motion.
- The packed consumer changed from 407,380 to 407,382 gzip bytes of JS and from 89,985 to 89,743 of CSS. The single Button stayed at 1,672 and 4,427 bytes respectively.

## M61 · Keep neighboring actions separate

The person reading an alert can open it or dismiss it. The person reading a past revision can inspect it or restore it. A slip changes the outcome. **Threshold leads** here. Each action needs a predictable area of its own. Manuscript keeps the subject, amount or previous value readable alongside it. Exchange shows the consequence through the remaining items, pressed state, checkmark or expanded row.

I checked the 157 target signals against the rendered controls in their default demos. I included wrapping labels, looked for controls reached only after opening a surface, and checked where the browser sends a point near each edge of selected actions. The project uses 44 CSS px for touch and 32 for a fine pointer through [the target token](../packages/core/tokens.css). A small bounding box is a reason to investigate. Inline links, associated labels and a larger hit area drawn by a pseudo-element all affect that decision.

### Which actions changed?

The first 17 demos cover repeated actions with distinct consequences. Names below refer to the original inventory. The test column describes what a reviewer can try.

| Task | Decision | Demos | Try it |
| --- | --- | --- | --- |
| Act on one item | Reserve a separate target for the small action. Keep the adjacent choice available. | Attachment, ChatHistory, ContinueWatching, LessonVideo, NotificationInbox, PlayQueue | Open the attachment from its thumbnail. Compare opening a chat with editing it, seeking with removing a note, and reading an alert with dismissing it. |
| Change visibility or position | Keep the icon small inside a rectangular target. Keep space for the disclosure in leaf rows. | BalanceCard, OrderList, Panel, Sortable, TreeTable | Mask the amount, move a row, open a nested folder and return by keyboard. |
| Confirm a choice | Use the shared label around each native checkbox. Retain the mixed channel state and individual accessible names. | NotificationPrefs, WorkoutLog | Tap near the edge of a label, check which value changed, then press Space to reverse it. |
| Edit a record or repeat an action | Give fields, row actions, links and restore buttons enough height. Let order actions wrap. | JournalEntry, LineItemEditor, OrderHistory, VersionHistory | Compare the record with the total before removing a line, placing another order or restoring a version. |

**Manuscript leads** when a table runs out of space. At 320 px the event name and the weight of a previous set broke into individual characters. The notification table now reserves space for the event and lets each channel use the width of its label. Wide workout and tree tables scroll locally. Threshold keeps the controls usable. Exchange keeps the row state and previous value with the action. TreeTable now has a scroll container around the native table. Its class, attributes and Expression settings still reach the table.

### Which targets needed another check after M61?

Of the other 140 demos, 135 still exposed a small box in the narrow fixture. Five require another state to repeat the original observation. The groups below identify the next check for each. A family can share a check without sharing a fix. For example, a reference in a sentence and a stand-alone navigation link have different spacing constraints.

| Task | Next check | Inventory entries |
| --- | --- | --- |
| Reveal the control first | Open the sheet, drawer, command list, lens or dialog. The initial 320 px pass did not reproduce a small box. | ActionSheet, CartDrawer, Command, Loupe, ReportDialog |
| Read, follow a reference and return | Check whether the hit area extends to the whole row. Keep a reference within prose on the same baseline. Check footnote return focus. | ActivityFeed, ApplicationStatus, ArticleHeader, AzIndex, ChapterList, FootnoteRef, Footnotes, ForumTopics, GroupCard, KnowledgeArticle, Link, NewsletterSignup, Paywall, ProductCard, ProfileCard, SearchResult, Sources, TagCloud, TrendList |
| Locate a point, interval or cell | Measure spacing and reachable alternatives. Move by keyboard, then check the selected value after scrolling or zooming. | Annotator, AvailabilityGrid, Calendar, EventCalendar, Gantt, HabitTracker, HeatmapCalendar, Hotspots, MapPins, PresetRange, RangeCalendar, RoomBooking, Scheduler, Spreadsheet, UptimeBar |
| Enter a value | Find the label, focus the field from its edge, type, and verify the committed value. Test reset and native picker variants separately. | ColorPicker, Combobox, ContactPicker, ContextChips, ContrastChecker, CurrencyConverter, DatePicker, DateTimePicker, FloatLabel, Formula, Gradebook, Inplace, InputNumber, InputOTP, InputTags, LanguageSwitcher, MeasureConverter, PickList, PromptInput, Quiz, RecurrencePicker, ReturnRequest, RuleBuilder, SlotPicker, StockLevels, Terminal, TimePicker, TimezonePicker, UnitConverter |
| Select one or several values | Compare the visible mark with the enclosing label. Confirm selected, disabled and focus states after the next action. | FollowButton, Rating, Reactions, Rsvp, ShortcutRecorder, Swap, ThemeToggle, Thermostat, Toggle, ToggleGroup, VariantPicker, WishlistButton |
| Seek, drag or resize | Check both ends of travel. Exercise a keyboard or button alternative without losing the current position. | AudioPlayer, Carousel, Kanban, Lyrics, MiniPlayer, Resizable, Slider, SliderCaptcha, StickyBoard, Transcript |
| Move through a collection | Find the responsible link, trigger or page control. Check where focus goes when the next group opens. | DataView, EmojiPicker, FileBrowser, Layout, Menubar, NavigationMenu, Pagination, PortfolioGrid, PosterRow, PromptLibrary, SearchResults, SidebarNav, Stage, Steps, StoreLocator |
| Reveal or dismiss information | Test an expanded and a collapsed state. The summary must remain reachable when text wraps. | Bubble, EmailView, FaqSearch, Fieldset, Marquee, NovelBox, PriceTicker, ReadMore, Reasoning, ReviewSummary, RunTrace, ShipmentTracker, Splash, ToolCall, WebhookLog |
| Edit or invoke a command | Separate a local control from actions supplied by the example. Check adjacent commands and whether focus follows the changed record. | AnswerCompare, BillOfMaterials, CallScreen, CheckAnswers, DeployList, Editor, EmailComposer, FacetFilter, FilterBar, LogViewer, MarginComments, PickingList, PostComposer, PricingTable, SavedForm, ShareAccess, Skew, TaskList, TicketView, VoiceInput |

### How the targets were checked

I compared the built docs at M60 with the M61 changes in Chromium. Each sample used the first enabled instance of a control in its demo, with the inbox open. For checkboxes I measured the wrapping label when present. The 30 samples include the sortable grip both on its own and in PlayQueue. Each ran in English and Bahasa Indonesia with Continuity, Composition, Dialogue and Narration. Motion was reduced so a moving boundary could not change the result.

| Viewport and input | Samples | Below the project minimum before | After |
| --- | ---: | ---: | ---: |
| 320 px, touch | 240 | 232 | 0 |
| 1366 px, mouse | 240 | 128 | 0 |

The center and four points 2 px inside the edges reached the intended target in both runs. The gain was more room to hit it. The small Attachment filename still appeared in the default demo scan. Its link covers the tile through a pseudo-element. The center and four edges of the tile reached that link in Chromium and Firefox at both widths and in both languages.

The [browser checks](../e2e/components.mjs) cover a representative target in each of the 17 demos. They also verify the balance toggle, the surviving inbox items, checkbox taps and keyboard reversal, space for row text and expansion inside the scrolling tree. On VersionHistory, BalanceCard and NotificationPrefs the focus outline had at least 3.71∶1 contrast against the sampled surface across all six palettes, three moods and four Expressions. Restore text had at least 13.07∶1.

At a 320 px viewport, TreeTable previously extended 6 px past its container and WorkoutLog extended 21 px. Both stayed within the container on the repeat pass over 446 demos. The [reduced-motion check](../e2e/motion.mjs) passed on all 880 component pages. The [axe scan](../e2e/axe.mjs) found no serious or critical violations on the 48 selected pages in either of the two tested themes.

The packed consumer now ships 407,454 gzip bytes of JavaScript and 89,787 of CSS, leaving 213 bytes under the CSS limit. The single Button stayed at 1,672 and 4,427 bytes. These measurements cover the packed build. They say nothing about a reader's network speed.

### Limits of the evidence

The automated UX checks treated checkbox columns as empty and repeated examples of upload progress as successive loading states. Each checkbox carries a value. The upload states are separate files shown together. Keep those examples.

The recorder attributed some page movement during loading to hover on NotificationPrefs and Uploader. Moving the pointer in and out four times after the fonts loaded produced no layout shifts on either page. Initial movement, spacing between balance examples, repeated graph instructions and the short description measure in Empty remain separate review items.

These are automated browser observations and a visual review of selected states. No participant sessions, physical touch trials or screen reader sessions were run. The original inventory, including its 194 entries with limited evidence, stays available for comparison.

## M62 · What happens after opening a control?

Opening the five outstanding examples exposed two places where a keyboard user could lose their place. Removing a cart line or sending a report left focus on the document body. In the narrow preview, moving the lens to the right edge also added 58 px of horizontal scrolling.

Threshold leads for CartDrawer, Command and ReportDialog because readers need a clear boundary between changing a value, selecting an action and dismissing it. Manuscript keeps the name and price together above a separate row for quantity and removal. The docs reset now preserves the spacing between lines. Exchange underlines the current command, focuses the missing reason or the confirmation, and moves focus to a surviving item name or the empty cart after removal. Another Enter cannot immediately remove the next item.

Manuscript leads for Loupe because the detail at the edge must stay visible. Threshold bounds the lens by the image width. Exchange keeps the sample centered on the requested point and Escape hides it. ActionSheet needed no layout change. List and grid actions already cleared the minimum, and cancellation returned focus to the opener.

Opening the grid immediately after dismissing the list exposed a timing issue in Chromium and Firefox. The list’s delayed close event could dismiss the new grid. Sheet now follows Modal and ignores a close event when the dialog has already reopened. The [regression test](../packages/svelte/src/components/DialogReopen.test.ts) checks both the delayed event and a subsequent ordinary close.

The [browser checks](../e2e/components.mjs) exercised both languages in Chromium and Firefox at 320 px. In Chromium, 14 samples per language and Expression included both sheet layouts, the open panels, the inline command scope and the image. With reduced motion, 56 of 112 touch samples at 320 px and 16 of 112 mouse samples at 1366 px fell below the project minimum before the change. All 224 cleared it afterwards. The center and four points 2 px inside the edges reached each control. At full travel the 270 px lens preview now fits its width.

Across six palettes, three moods and four Expressions the sampled cart removal outline, report radio outline and search focus line measured at least 3.71∶1 against their surfaces. The packed consumer measured 407,623 gzip bytes of JavaScript and 89,833 of CSS. The UX scan still flagged the 1.8 line height on the Loupe instruction and movement during page load. Command keycaps identify different shortcuts and stay visible. These checks used automation and selected screenshots. No participant sessions were run.

## M63 · Can I change my mind?

Tap the second star, then tap it again. In Firefox the rating could clear while the stars still showed the old score. In Chromium pressing Space on the selected radio could leave the choice in place.

**Exchange leads for Rating** because the visible score must agree with the submitted value. Only a mouse previews a score on hover. Choosing a value or using the keyboard ends the preview. Space on the selected radio clears the score and keeps focus there. Manuscript distinguishes empty stars and hearts by their outline and keeps read-only scores compact. Threshold gives each enabled label the full target.

**Threshold leads for the other eleven controls** because a small mark can be hard to reach even when the current choice is clear. FollowButton, Reactions, Rsvp, ShortcutRecorder, Swap, ThemeToggle, Thermostat, Toggle, ToggleGroup, VariantPicker and WishlistButton use the shared minimum on the button or label. Manuscript keeps five sizes together in the narrow example and lets thermostat modes wrap when needed. Exchange keeps the outcome visible. Changing size preserves the selected color, switching the thermostat off disables adjustments and Escape restores the previous shortcut.

### What changed in the browser?

The [browser checks](../e2e/components.mjs) cover touch and keyboard changes in English and Bahasa Indonesia. The Chromium comparison used 16 samples per language and Expression at each width, with motion reduced.

| Viewport and input | Samples | Below the project minimum at M61 | After M63 |
| --- | ---: | ---: | ---: |
| 320 px, touch | 128 | 116 | 0 |
| 1366 px, mouse | 128 | 40 | 0 |

Across M62 and M63, browser hit testing at the center and four points 2 px inside the edges reached the intended control in all 480 samples, both before and after. The change gives each action more room. The [accessibility scan](../e2e/axe.mjs) reported no serious or critical violations on 32 pages in two themes. Toggle and ToggleGroup share a page. The [reduced-motion check](../e2e/motion.mjs) passed on all 880 component pages.

Across the six palettes, three moods and four Expressions, sampled text and rating marks measured at least 4.5∶1 against their surfaces. Toggle and FollowButton focus outlines measured at least 3.71∶1. The packed consumer measured 407,722 gzip bytes of JavaScript and 89,929 of CSS, leaving 71 bytes under the CSS budget. The single Button stayed at 1,672 and 4,427 bytes.

The UX scan flagged borders inside the preview. The cart quantity and selected variant each need a boundary within that example. The diagonal across a sold-out size communicates availability. The ShortcutRecorder hint still has a 1.8 line height. Repeated hover after fonts loaded produced no layout shifts. The reviewed examples fit at 375, 768, 1024 and 1366 px. This was an automated review with selected visual checks. No participant, physical touch or screen reader sessions were run.

### What remains to check?

M61 through M63 covered 34 of the 157 original target warnings. The [table above](#which-targets-needed-another-check-after-m61) lists the seven remaining groups alongside the two completed in M62 and M63. Of the 123 entries left to investigate, 19 concern reading and following a reference. Check the full clickable area of each link and where focus returns after a footnote.

## M64 · Return to the sentence

**Manuscript leads for Link, FootnoteRef and the citation marks in Sources.** A reference inside a sentence needs to stay with the words it explains. Threshold keeps the underline or raised number recognizable. Exchange takes the reader to the corresponding note or source. A note receives focus without adding a tab stop. Tab reaches its return arrow and Enter takes focus back to the original number.

**Threshold leads for standalone destinations.** Footnotes reserves a column for the return arrow. The whole source row leads to its single destination. ArticleHeader gives the topic and byline separate links. Manuscript keeps titles, body text and attribution distinct. Exchange moves focus to the requested KnowledgeArticle heading and to the acknowledgement when the reader votes. Tab then reaches the related articles.

I compared seven standalone targets in Chromium at M63 and M64, in English and Bahasa Indonesia across all four Expressions with motion reduced. At 320 px with touch, 56 of 56 fell below the project minimum before the change and none after. At 1366 px with a mouse the count fell from 48 to zero. The narrow English return arrow grew from 11 × 16 to 44 × 44 CSS px. The center and four edge points reached the intended destination in all 112 updated samples. Chromium and Firefox completed the keyboard round trip in both languages.

## M65 · Find the next entry

**Threshold leads for AzIndex.** The docs preview scrolled separately, so the fixed header offset put the letter bar over the first names. The preview now lets the bar stick to the page. A short viewport bounds its height. Manuscript keeps the letters in order, including those with no entries. Exchange uses the measured bar height when a reader jumps to a group. Focus follows the jump, then Tab reaches the first link.

**Manuscript leads for ActivityFeed and SearchResult.** The feed keeps the destination underlined within the event. The result gives its title a full line to act on and leaves the excerpt selectable. Threshold separates each link from its context. Exchange preserves the link destination and the highlighted query.

**Threshold leads for ApplicationStatus, ForumTopics and TrendList.** The next action gets its own target and each linked topic has one destination across the row. Manuscript keeps the metadata subordinate. Exchange leaves unlinked rows inert. **Exchange leads for ChapterList and TagCloud** because the current chapter or the picked tag must match the choice. Threshold keeps the shortest chapter and smallest tag reachable. Manuscript preserves the chapter order and relative tag weights.

Across the same languages and Expressions, eight targets per combination gave 64 samples per viewport. The count below the minimum fell from 49 to zero on touch and from 48 to zero with a mouse. Before the change the letter bar intercepted a hit on the first name in all 16 combinations. All 128 updated samples passed the five-point check. Chromium and Firefox also verified the group jump, keyboard selection and chapter change in both languages.

## M66 · Open the card or act here?

**Threshold leads for GroupCard, ProductCard and ProfileCard.** Following a name and acting on a card have different consequences. The name gets a link of its own. The group and profile actions can move to a new line. Manuscript keeps the description, price and availability with their subject. Exchange lets a reader join or request access, add an available product or follow a profile without opening the link.

**Exchange leads for Paywall and NewsletterSignup.** Choosing another plan keeps both rows in place. A rejected signup returns focus to the address. A successful one moves focus to the confirmation. If the reader has already moved on, the response leaves focus there. Threshold makes the whole plan label selectable and gives sign-in its own target. Manuscript allows the price to wrap before the plan name and moves the signup button below the field when space runs out.

### What changed in the browser?

Eleven targets per language and Expression gave 88 samples per viewport. At 320 px with touch, 32 fell below the minimum before the change. At 1366 px with a mouse, 28 did. All 176 cleared it afterwards. The group and newsletter examples now fit at 320 px across both languages and all four Expressions.

Across M64 through M66, all 416 updated samples passed the five-point hit check. The English examples also fit at 375, 768, 1024 and 1366 px. The [browser checks](../e2e/components.mjs) exercised the flows in Chromium and Firefox in both languages. The [accessibility scan](../e2e/axe.mjs) reported no serious or critical violations on 38 pages in two themes. Across six palettes, three moods and four Expressions, sampled text measured at least 5.81∶1 against its surface and sampled focus indicators at least 3.71∶1.

The UX scan flagged the space between group and product cards. Their borders separate neighboring cards. Footnotes keeps the return target separate so readers can select the note. The scan recorded movement during page load, including the KnowledgeArticle page sidebar. Repeating hover twice after fonts loaded produced no layout shifts on ChapterList, ProductCard, GroupCard, TrendList or KnowledgeArticle at either width.

The packed consumer changed from 407,722 to 408,148 gzip bytes of JavaScript and from 89,929 to 89,916 of CSS. That leaves 84 bytes under the CSS budget. The single Button stayed at 1,672 and 4,427 bytes respectively. This review used automation and selected screenshots. No participant, physical touch or screen reader sessions were run.

### What remains to check?

The reading and reference group accounts for 19 entries. That brings the total reviewed to 53 of 157. The other 104 span six groups in the [inventory](#which-targets-needed-another-check-after-m61). The next group covers locating a point, interval or cell. Verify that keyboard movement and scrolling preserve the selected value.

## M67 · Find the day before choosing it

**Manuscript leads for EventCalendar.** At 320 CSS px several event titles showed only an initial. Below a container width of 36 rem the same buttons now form a dated agenda. A month with no events keeps its grid. Threshold gives each event and disclosure a full row, from 26 × 21 to 236 × 44 px in the English touch example. Exchange keeps the expanded state on the disclosure and reports the chosen event through the same callback.

**Threshold leads for Calendar, PresetRange and RangeCalendar.** Seven equal columns keep the last day and the Clear action in reach. At 320 px the range preview shed 34 px of overflow. Touch rows are 44 px tall. In the narrow examples each day has 33 to 35 px of width, a deliberate compromise to keep the week together. Month navigation and presets meet the full touch target. Manuscript preserves the order of weekdays and the two ends of a range. Exchange keeps the selected day legible on hover and distinguishes keyboard focus on a filled day.

The [browser checks](../e2e/components.mjs) cross a month boundary, reject a disabled date, choose a preset, extend and clear a range, then open a hidden event by keyboard. They passed in both languages in Chromium and Firefox at 320 px.

## M68 · Follow a choice across the grid

**Threshold leads for AvailabilityGrid, HabitTracker, RoomBooking and Spreadsheet.** A person needs to reach one cell without changing its neighbor. At 320 px the sampled availability slot grew from 35 × 18 to 44 × 44 px, the habit checkbox gained a 44 px label around the native mark, the room slot widened from 28 to 44 px and the sheet row grew from 32 to 44 px. Manuscript keeps the columns aligned inside their own scroll regions. Exchange lets a reader move away and check which cell changed. On the availability grid, dragging across cells paints a range. Start a scroll on the headings or time gutter.

**Exchange leads for Gantt and Scheduler.** Following a task or moving an event should keep it in view. The sticky Gantt labels now activate their bars. The default row height changes from 36 to 44 px. Scheduler gives each event a Tab stop because arrows already edit time and day. The title field opens with Enter. Threshold gives short tasks a full label as an alternative. Manuscript preserves the scale of task duration and overlapping appointments, so short bars and resize grips can still be smaller than the touch target.

In both languages, Chromium and Firefox exercised the far ends of the grids, a tap near the edge of a habit label, a booking choice, a committed spreadsheet edit and the last Gantt task. Moving the second appointment into another day retained its focus and selection. The editor then received focus.

## M69 · Reach a mark without losing its position

**Manuscript leads for Hotspots, Annotator and MapPins.** A mark belongs to a specific part of the image or map. Enlarging the drawing can hide what the reader needs to see. Threshold extends a transparent edge around the hotspot and makes annotation names and map controls easier to reach. Exchange keeps the annotation name in sync with its mark. A list below the map lets someone choose between overlapping pins. Zoom keeps the chosen location centered. Tabbing to a distant pin brings the new focus back into view.

**Exchange leads for HeatmapCalendar and UptimeBar.** People need to check one value while keeping the sequence in view. A date field reveals the day and the readout remembers its count when focus leaves. Tapping or sliding across the uptime bar reports the period, including when a finger lands in a gap. Threshold gives the date field and the whole bar a touch target. Manuscript keeps the 12 px squares and the widths of individual periods proportional to the available space. Arrow keys still allow precise inspection.

### What changed across M67 through M69?

I sampled 18 targets in each language and Expression at 320 px with touch and at 1366 px with a mouse. Of 144 touch samples, 136 fell below 44 × 44 px before the change and 32 afterwards. For the mouse, 80 of 144 fell below 32 × 32 px before and 16 afterwards. The remaining cases were narrow calendar days on touch and individual heatmap and uptime marks at both widths. The annotation list grew from 27 to 44 px tall on touch and the hotspot target from 24 to 44 px square.

The map list, date field and whole uptime bar added 48 samples. All met the target for their input method. All 336 updated samples registered at the center and four edges. The English previews also fit at 375, 768, 1024 and 1366 px. The [accessibility scan](../e2e/axe.mjs) found no serious or critical violations on 30 pages in two themes.

Across six palettes, three moods and four Expressions, the sampled text reached at least 4.51∶1 against its surface and the sampled focus indicators at least 3.15∶1. The reduced-motion check passed on 880 pages. Chromium and Firefox ran the interaction checks in English and Indonesian. The map check caught a case where Tab focused the right pin but the browser scrolled to its old coordinates. The check now requires the focused pin to be in view.

The UX scan treated checkbox columns as blank, numbered hotspots as competing primary actions and hidden month cells as a second date format. The columns accept input, the numbers identify locations and the narrow agenda shows one date format. The scan also recorded movement during page load. Repeating hover after fonts loaded exposed a separate issue on the desktop heatmap. Changing the count moved the readout. Reserving space for it removed that shift.

The packed consumer changed from 408,148 to 409,131 gzip bytes of JavaScript and from 89,916 to 89,980 of CSS. That leaves 20 bytes under the CSS budget. The single Button stayed at 1,672 and 4,427 bytes respectively. This review used automation and screenshot inspection. No participant, physical touch or screen reader sessions were run.

### What remains to check?

The 15 entries in this group bring the total reviewed to 68 of 157. The other 89 span five groups in the [inventory](#which-targets-needed-another-check-after-m61). Next, check the 29 entries in “Enter a value” from label and focus through editing, reset and confirmation.

### M70 · Can I finish an edit without losing my place?

**Manuscript leads** for CurrencyConverter, MeasureConverter and UnitConverter. The amount comes first, even in a narrow panel on a wide screen. A shared container rule keeps the source, swap and destination in reading order. Threshold gives the fields and swap button room for a fingertip. Exchange shows the recalculated value and lets the reader reverse the conversion.

**Threshold leads** for FloatLabel, Inplace, InputNumber, InputOTP and InputTags. A reader should be able to start at the edge of the field and reach the last digit or the close button. FloatLabel already passed. At 320 px the six code cells used to overflow by 30 px. They now share one line at about 36 × 48 px each. Manuscript keeps the digits grouped. Exchange accepts a whole code from the first cell and supports Backspace across cells. In the Inplace example, Enter now returns focus to the updated title. Chromium previously sent the default click to the restored button and reopened the editor.

**Exchange leads** for Formula, ContextChips, PromptInput and Terminal. Each action yields something the reader can check, from a corrected total to a recalled command. Threshold enlarges the correction, add and typing targets. Manuscript keeps the result beside the expression and the response after its command.

### M71 · Can I pick a value and change my mind?

**Threshold leads** for ColorPicker, ContrastChecker and LanguageSwitcher. The color well used to shrink beside six presets. The presets now wrap, and the well, swap button and language choices respect the input target size. Manuscript keeps each hex value with its swatch. Exchange lets the reader repair an invalid color and swap it with the background.

**Exchange leads** for Combobox, ContactPicker, TimezonePicker and PickList. A selection should be easy to revise. Removing a Combobox chip returns focus to its input, and moving a list item leaves focus in the receiving list. Threshold gives the remove button, search field and options a larger hit area. Manuscript lets a long selected name wrap and keeps the list height tied to its row count.

**Manuscript leads** for DatePicker, TimePicker and DateTimePicker. Changing the time should leave the chosen date intact. Threshold keeps the small time field, native date input and range trigger reachable. Exchange supports clearing the date and closing the range picker with Escape. The checks exercise the native input value and the custom trigger. They do not operate an OS picker dialog.

### M72 · Can I check the result and try again?

**Manuscript leads** for Gradebook and StockLevels. A score needs a readable student name beside it. Reserving space for the sticky column keeps names together. Scrolling the focused cell into view keeps the first score clear of that column when the reader tabs back from the last one. Threshold gives the score field and stock filter a full touch target. Exchange updates the average or restores the complete stock list.

**Threshold leads** for RecurrencePicker, SlotPicker and Quiz. The complete day, time or answer label accepts the choice. Manuscript preserves the order of the days and questions. Exchange shows the calendar rule, skips unavailable times and returns focus to the question when the reader retries. Firefox dropped focus when the quiz tried to focus the legend itself. The question text inside the legend now receives focus.

**Exchange leads** for RuleBuilder and ReturnRequest. After adding a rule, focus moves to the new choice. After removal, it moves to the next choice or the add button. The examples show the saved rule or submitted items and quantities as formatted JSON. Previously both printed `[object Object]`. Manuscript lets the result wrap within the preview. Threshold keeps the quantity control, reason and row actions reachable.

### What changed across M70 through M72?

The review sampled 53 targets in each language and Expression at 320 px with touch and 1366 px with a mouse. The number below 44 × 44 px fell from 383 to 16 of 424 touch samples. All 16 were the first and last cells of the six-digit code. The number below 32 × 32 px fell from 72 to zero of 424 mouse samples. All 848 updated samples registered at the center and four edges. The eight previous misses were at the left edge of the first Gradebook score.

The English previews also fit at 375, 768, 1024 and 1366 px. The [accessibility scan](../e2e/axe.mjs) found no serious or critical violations across 58 pages in two themes. Across six palettes, three moods and four Expressions, seven sampled fields had text contrast of at least 13.07∶1 and focus outlines of at least 4.54∶1 against their backgrounds. Chromium and Firefox exercised both languages, including desktop date clearing and a simulated paste into the code field.

The UX scan flagged spacing between return items. Each item has its own border, and the price wraps inside that border to leave room for the quantity. The scan also recorded shifts during page load. Replaying hover after the fonts settled on the six flagged examples moved no measured elements. Three state traces differed in coverage, so those comparisons are inconclusive.

The packed consumer changed from 409,131 to 409,268 gzip bytes of JavaScript and from 89,980 to 89,989 of CSS. The single Button stayed at 1,672 and 4,427 bytes respectively. Only 11 bytes remain under the CSS limit. This review used automation and screenshot inspection. No participant, physical touch or screen reader sessions were run.

### What remains to check?

These 29 entries bring the total to 97 of 157. The other 60 span four groups in the [inventory](#which-targets-needed-another-check-after-m61). Next, check the 10 entries in “Seek, drag or resize” at both ends of travel, with a keyboard or button alternative.

### M73 · Can I move it and still see where I was?

Drag the playhead on a mini player. The line was 4 CSS px tall, so a finger had little to hold. Every control in this group moves something, and each end of its travel must stay in reach.

**Threshold leads** for AudioPlayer, Carousel, MiniPlayer, Resizable and Slider. Seek bars, dots and sliders now have a full target, while their visible tracks stay thin. A divider keeps its 6 px line, and its middle has the target. A drag that starts beside the line keeps that distance. Manuscript keeps the time and track title readable. When carousel dots wrap to more rows, the arrows stay over the slides. The pause button stands beside the next arrow, so a short slide cannot stack them. The narrow mini player moves its controls to a second row, and the title grows from 92 to 220 px wide. Exchange gives the audio position as "1:23 of 3:45" to a screen reader.

**Manuscript leads** for Lyrics and Transcript. The words are the subject, and they are also the way to seek. Each line and time has a full target. Threshold keeps focus distinct from the current line. Exchange waits for Enter, Space or a tap before it seeks, so Tab alone keeps the current position.

**Exchange leads** for Kanban, SliderCaptcha and StickyBoard. A reader must see what moved and where it stopped. A held card and the place that receives it have dashed edges. A missed puzzle shows ✕ until the next try, and Home and End go to both ends of the track. When you remove a note, focus moves to the next note or to the add button. Manuscript keeps a saved note inside a narrow board without a change to its saved place. Threshold enlarges the grips, tools and handles.

The library divider and the puzzle now read their names from the label packs. Before, Bahasa Indonesia pages announced English defaults for them.

### What changed in M73?

The review measured the first and last control of each kind in the demos. It used English and Bahasa Indonesia, all four Expressions and reduced motion. The [table of groups](#which-targets-needed-another-check-after-m61) lists the ten entries.

| Viewport and input | Samples | Below the project minimum before | After |
| --- | ---: | ---: | ---: |
| 320 px, touch | 272 | 224 | 0 |
| 1366 px, mouse | 272 | 128 | 0 |

The largest changes were the divider at 6 px and the mini player track at 4 px. Carousel dots grew from 18 × 4 px, and sticky note tools from 16 × 24 px. Each now measures 44 × 44 CSS px on touch.

The check also sent a point to the center and four edges of each sample. Before the change, 6 samples per viewport missed, all on the mini player track. After it, 32 touch and 8 mouse samples still miss an edge. At both widths, one end of a nested divider sits under the middle target of the outer divider. At 320 px, a second sticky note also covers part of the first. Focus on the first note brings it to the front.

The [browser checks](../e2e/components.mjs) operate each control by keyboard in both languages, at 320 px with touch and 1366 px with a mouse. Chromium and Firefox passed the M73 checks. The [accessibility scan](../e2e/axe.mjs) found no serious or critical violations on 30 pages in two themes. The [reduced-motion check](../e2e/motion.mjs) passed on all 880 component pages.

Across six palettes, three moods and four Expressions, sampled text measured at least 4.55∶1 against its surface. Sampled track, dot and divider edges measured at least 3.72∶1, and focus outlines at least 3.15∶1. Before the change, the focus outline on a sticky note measured 1.05∶1 in the Night mood. In forced colors, the slider and mini player use system colors, so their tracks and thumbs stay visible. The current carousel dot stays thicker than the others.

The packed consumer changed from 409,268 to 409,603 gzip bytes of JavaScript and from 89,992 to 89,974 of CSS. That leaves 26 bytes under the CSS limit. The single Button stayed at 1,672 and 4,427 bytes respectively. To make room, component styles now drop fallbacks for tokens that `tokens.css` always defines.

The UX scan reports one new rule, a border inside a border on the puzzle track. Keep it, because the track edge now has 3∶1 contrast. The same rule covers 25 elements on Kanban, up from 15. The state scan still records movement during page load on AudioPlayer, MiniPlayer, Resizable and Slider. Older layout findings on the ten pages stay open for review.

This review used automation and screenshot inspection. We did not run sessions with participants, physical touch devices or screen readers. A reader who cannot drag still has no one-pointer way to set a divider size, move a card or note, or solve the puzzle. A double-click resets a divider, and the other moves need a keyboard. The transcript shows a bar on every line in forced colors, and bold text marks the current line. Firefox sometimes fails the older Gradebook check on the first load, with and without this change.

### What remains to check?

These 10 entries bring the total to 107 of 157. The other 50 span three groups in the [inventory](#which-targets-needed-another-check-after-m61). They are “Move through a collection” (15), “Reveal or dismiss information” (15) and “Edit or invoke a command” (20).

### M74 · Where am I after I move?

Open the pagination example. Press 8. The focus ring used to stay in the same place, which now showed page 9. Every component in this group moves the reader through a collection. The reader needs to reach the control and to know where the next group starts.

**Exchange leads** for Pagination, DataView and SearchResults. The reader asks for another page and needs an answer. Pagination now keeps focus on the chosen page. In DataView and SearchResults, focus moves to the start of the new items. A spelling suggestion sends focus to the status line, which reports the new search. Manuscript keeps the page number and the result count visible. Threshold gives each page, filter and sort control a full target.

**Manuscript leads** for FileBrowser, Steps, PromptLibrary and SidebarNav. The reader must understand where they are. After a folder choice, focus moves to the first item of that folder. A chosen step keeps focus. A chosen prompt gives focus to its title, also when the detail sits below the list. The current link now has an underline as well as a color. Threshold enlarges the path, step, tag and section targets. Exchange lets the reader go back by the same control.

**Threshold leads** for Layout, Stage, Menubar and NavigationMenu. The reader chooses to open a menu or a drawer, and that choice changes what they can reach. An open drawer makes the page behind it inert, and it returns focus when it closes. A drawer in Layout leaves at least 44 CSS px of backdrop for a finger. The menu entries wrap at 320 px, and the NavigationMenu panel stays on screen. It was 634 px wide there. A panel that is too long for the screen now scrolls, above its entry when that side has more room. Exchange returns focus to the entry after a link choice.

**Threshold leads** for EmojiPicker, PortfolioGrid, PosterRow and StoreLocator. A choice needs room for a fingertip. The emoji grid shows five cells in a row at 320 px, each at least 44 px wide, and the arrows follow those rows. A search keeps one Tab stop in the grid. The poster arrows stay focusable at the ends of the row. Only the arrow glyph dims there, so the focus outline stays opaque. Manuscript keeps each work, poster and store with its name.

### What changed in M74?

The review measured the first and last control of each kind in the demos. It used English and Bahasa Indonesia, all four Expressions and reduced motion. The [table of groups](#which-targets-needed-another-check-after-m61) lists the 15 entries.

| Viewport and input | Samples | Below the project minimum before | After |
| --- | ---: | ---: | ---: |
| 320 px, touch | 540 | 344 | 0 |
| 1366 px, mouse | 532 | 140 | 0 |

The emoji cells grew from 28.5 to at least 44 px. The sidebar links grew from 23 to 44 px tall, and the store links from 19 to 44 px. A step marker still draws at 28 px, and its hit area measures 44 px. No sample missed its center or an edge, before or after.

The [browser checks](../e2e/components.mjs) operate all 15 components in both languages, at 320 px with touch and 1366 px with a mouse. Chromium and Firefox passed the M74 checks. One Firefox run failed the older AudioPlayer check, and two repeat runs passed. The [reduced-motion check](../e2e/motion.mjs) passed on all 880 component pages.

Across six palettes, three moods and four Expressions, sampled text measured at least 4.51∶1 against its surface. Sampled field edges measured at least 3.78∶1, and focus outlines at least 3.72∶1. Before the change, three field edges measured 1.22∶1. The current page number and the Use button of a prompt measured 3.46∶1, because they used the ink of the page on the accent. In forced colors, the current page and the pressed filters now have an underline, and the Stage menu button keeps its bars.

The packed consumer changed from 409,603 to 410,547 gzip bytes of JavaScript and from 89,974 to 89,998 of CSS. That leaves 2 bytes under the CSS limit. The single Button JavaScript stayed at 1,672 bytes. Its CSS changed from 4,427 to 4,451 bytes with the new tokens. To make room, components dropped reduced-motion rules that repeated the zero durations in `tokens.css`. Those durations now apply to every element, so a duration on a wrapper cannot bring the motion back. Stage now uses the shared screen reader class.

The UX 0.4.0 scan reports no new layout rule on the 15 routes at either width. Older findings about repeated text, filled buttons and spacing stay open for review. One state trace reported a badge that moved on hover on the Layout example. Two replays after the fonts loaded passed, and a direct measurement found no movement. The state scan still reports movement during page load, filters that the URL does not keep and one screen difference.

This review used automation and screenshot inspection. We did not run sessions with participants, physical touch devices or screen readers. Emoji names stay in English unless an application supplies other names. Pages that use `href` leave focus to the application router. A narrow screen still needs two or three rows for a long page list.

### What remains to check?

These 15 entries bring the total to 122 of 157. The other 35 span two groups in the [inventory](#which-targets-needed-another-check-after-m61). They are “Reveal or dismiss information” (15) and “Edit or invoke a command” (20).

### M75 · Can I open it and close it again?

Open the read more example on a narrow screen. Read to the end, then press Show less. The button was 24 CSS px tall, and a long fold can leave it above the screen. Every component in this group shows or hides information. The reader needs to reach the control and to keep their place.

**Manuscript leads** for Bubble, EmailView, FaqSearch, Fieldset, ReadMore and Reasoning. The reader asks for more text and must not lose the line. Bubble and ReadMore keep the toggle on screen after a fold. Reasoning stays open when focus is in its text. A disabled Fieldset no longer fades its toggle, which stays active. Threshold gives each toggle a full target. FaqSearch already passed, so it did not change.

**Exchange leads** for ReviewSummary, RunTrace, ShipmentTracker, ToolCall and WebhookLog. The reader opens a record and needs an answer. The RunTrace summary now has a chevron, so the reader can see that it opens. RunTrace and ToolCall wrap long names instead of cutting them. All time bars of RunTrace use one scale. WebhookLog keeps focus on the row after the retry button goes away. Manuscript keeps the status word beside each dot and icon.

**Threshold leads** for Marquee, PriceTicker, NovelBox and Splash. Moving or covering content needs a way to stop it and a way out. The Pause button and the links in the line now have full targets. A link with keyboard focus comes fully into view. With reduced motion, all items wrap and stay visible. The Pause button goes away, and its focus moves to the line. Splash is now a native modal dialog, so focus does not move to the page behind it. Escape closes it and returns focus. Only Splash uses Escape, because the other panels are part of the page.

A new [reveal sheet](../packages/core/src/styles/reveal.css) holds the shared target, chevron and focus rules.

### What changed in M75?

The review measured each control in the open and closed states of the demos. It used English and Bahasa Indonesia and all four Expressions. Each sample also hit the center and four edges of the control.

| Viewport and input | Samples | Below the project minimum before | After |
| --- | ---: | ---: | ---: |
| 320 px, touch | 784 | 440 | 0 |
| 1366 px, mouse | 784 | 336 | 0 |

The Splash Skip button grew from 40 to at least 44 px tall. The Read more button grew from 24 px, the Reasoning summary from 21 px and the Novel box arrow from 28 px. The Fieldset toggle grew from 16 px, and the arrow of EmailView from 14 px wide. The WebhookLog preview no longer scrolls sideways at 320 px.

The [browser checks](../e2e/components.mjs) operate 14 components in both languages, at 320 px with touch and 1366 px with a mouse. FaqSearch has a search and open check in the same run. Chromium and Firefox passed the M75 checks. Chromium also passed the full [documentation check](../e2e/docs.mjs).

Across six palettes, three moods and four Expressions, sampled text measured at least 4.51∶1 against its surface. Sampled control edges measured at least 3.78∶1, focus outlines at least 3.47∶1 and data marks at least 3.34∶1. Before the change, the error word of an open RunTrace row measured 3.86∶1. The done icon of ToolCall and the delivered dot of WebhookLog measured 1.18∶1. A time bar of RunTrace measured 2.31∶1 in one palette. In forced colors, the review bars, time bars and status dots now stay visible.

The packed consumer changed from 410,547 to 411,008 gzip bytes of JavaScript and from 89,998 to 89,604 of CSS. That leaves 396 bytes under the CSS limit. The single Button JavaScript stayed at 1,672 bytes. Its CSS changed from 4,451 to 4,468 bytes with the direction sign. To make room, components dropped transitions that no rule could start. The meters, the charts and the chevron now read a `--bless-dir` sign instead of `:dir(rtl)`. Each `dir` attribute sets the sign in `tokens.css`, so the nearest one wins. The consumer build turned `:dir()` into a long list of languages, which also missed right-to-left pages.

The UX 0.4.0 layout scan found one new rule on the 15 routes, a proximity note on the Bubble demo. A wider demo gap removed it. The other rules were present before, and the overlap counts did not change. The state scan still reports movement during page load. It reports one new hover movement on the Novel box page. The moved part is the Back to example link of the documentation site.

This review used automation and screenshot inspection. We did not run sessions with participants, physical touch devices or screen readers. The Bubble Show more button shows even when the text fits. A link in the hidden part of ReadMore text can still take focus. The direction sign does not follow `dir="auto"`. Older `[dir="rtl"]` rules in other components still follow an outer page.

### What remains to check?

These 15 entries bring the total to 137 of 157. The other 20 are in the [inventory](#which-targets-needed-another-check-after-m61) group “Edit or invoke a command”.
