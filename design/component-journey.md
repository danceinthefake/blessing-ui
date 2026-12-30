# From a first Button to the component reference

The reader marked a chapter as read on the [installation page](install-journey.md). Now they want to change how the action looks and reuse it in their own app. A second developer needs to prevent a double save on a timesheet.

## What leads each moment

| Moment | Lead and reason | Supporting roles |
| --- | --- | --- |
| Try a Button | Threshold lets the reader make one reversible change. | Manuscript keeps the chapter visible. Exchange changes the status and action label together. |
| Customize and copy | Manuscript pairs the chosen size and variant with runnable Svelte. | Threshold separates presentation from reading progress. Exchange confirms copying or selects the text for manual copying. |
| Save hours | Exchange distinguishes waiting from a local result. | Manuscript keeps the hours and destination visible. Threshold prevents another save until the first finishes. |
| Look up a prop | Manuscript puts the name, type and default together. | Threshold takes an experienced reader directly to the API. Exchange gives a route back to the example. |

The [six threads](README.md#from-six-threads-to-one-design-language) shape this sequence. **Consumer becoming creator** ties the example to the source. **Art and love** keeps the chapter title intact when the reader changes its status. **Possibility and commitment** separates an undoable choice from a pending save. **Archetype and authenticity** keeps a local save distinct from a reviewer's approval. **Belonging and voice** gives both languages their own chapter and timesheet code. **Comparison and self-worth** lets readers compare treatments on the same work, without scoring them.

The component inherits the site Expression. Continuity holds the subject steady, Composition frames the action, Dialogue pairs choice and response, and Narration follows the line of text. The label and result carry the same information when motion is off.

## Button evidence

Paired production builds against d4c6e8e8, Chromium, fresh Daylight, first visit. Distances measure the bottom of the first action from the top of the viewport. Overflow measures the expanded example's preformatted text. These are single local observations.

| Viewport | First action before → after | Source overflow before → after |
| --- | --- | --- |
| 320 × 640, touch | 1455 → 377 px | 416 → 0 px |
| 360 × 640, touch | 1314 → 377 px | 376 → 0 px |
| 768 × 840, touch | 850 → 389 px | 0 → 0 px |
| 1366 × 840, pointer | 842 → 385 px | 0 → 0 px |

The Blessing UX layout check found no faults at the two extremes. It flagged the shared type scale and repeated Snippet type for review. Keep the snippet type next to each name for lookup. The state trace still caught a desktop text shift (0.050, previously 0.186). The desktop page delivered about 4 KB more gzipped HTML, JS and CSS in this first pass. The reference pass will revisit the navigation cost.

A held pointer exposed a shared defect. In Night, the hover fill won while the label switched to pressed ink. Press now owns both colors together. The packed Button consumer used 1,672 B JS and 4,427 B CSS gzip. The full import used 404,894 B JS and 89,912 B CSS. Both passed the existing budgets.

The Button checks in [the browser suite](../e2e/components.mjs) passed in Chromium, Firefox and WebKit. The two phone pages passed automated axe checks in all three moods after removing inert sidebar buttons. The 18 chapter variants and two draft examples type-checked against blessing-ui 0.16.0. This covers simulated input and rendered outcomes. A reader still needs to try predicting what Undo changes and where the draft lives.

## From one example to the rest of the library

A reader looking for the next approver may never search for the word ApprovalFlow. A developer fixing an import may know the exact export. Both should reach the same live example. Follow the [discovery](home/discover.md) and [reading](home/learning.md) studies.

| Moment | Lead and reason | Supporting roles |
| --- | --- | --- |
| Find a component | Manuscript names the work the part does in the catalog and at the start of its guide. | Threshold offers a task, group or export name. Exchange counts results, keeps the URL and makes a failed search reversible. |
| Try it | Threshold puts the live choice before detailed guidance. Layout and Stage need their own viewport. | Manuscript keeps the source with its example. Exchange leaves the actual component in charge of the outcome. |
| Read a passage | Threshold separates expansion from opening the reader. | Manuscript preserves Maya’s chapter and the shift team’s instructions. Exchange shows what happened to the binding and returns focus. |
| Find it in use | Manuscript gives each component a place in a larger story where a block uses it. | Threshold links the part and the block in both directions. Exchange lets Back restore the search. |
| Move between guides | Threshold limits the sidebar to the current group and the catalog. | Manuscript preserves the full reading order in previous and next links. Exchange marks the current page. |

## Reference evidence

The two catalogs cover 446 exports in 440 guides. Six exports share another component’s guide. At this stage only Button and Excerpt had Indonesian editions. The Indonesian catalog identified the other 438 guides as English and let readers search those tasks in English. Both catalogs expose all the links before JavaScript runs.

The build uses the [registry](../apps/docs/.vitepress/components.ts) for the task and the [block metadata](../apps/docs-kit/scripts/components.mjs) for the examples. Checking both directions in the rendered output found 404 distinct guide and block pairs. The site block also lists `useScrollSpy`, a hook that has no component guide. The social card now uses the same export count as the catalog.

### What changed for a reader

These measurements repeat the Button comparison against d4c6e8e8 after adding the catalog and API links. The first action is the bottom edge of the first demo button or the first catalog card. The size column sums individually gzipped local HTML, scripts and styles for a fresh visit. It excludes fonts and other assets. This estimates page weight. Network timing varies.

| Page | First action, 320 px | First action, 1366 px | Desktop elements | Local gzip, bytes |
| --- | --- | --- | --- | --- |
| Button | 1455 → 421 | 842 → 405 | 2948 → 864 | 210332 → 211271 |
| Alert | 1492 → 368 | 877 → 360 | 2927 → 948 | 212181 → 211494 |
| Tabs | 529 → 360 | 449 → 352 | 2800 → 943 | 211468 → 211276 |
| Catalog | 709 → 613 | 638 → 503 | 3818 → 1546 | 218174 → 216051 |

At 320 px, the expanded first examples on Button, Alert and Tabs previously overflowed by 416, 492 and 543 px. All three now fit at 320, 360, 768 and 1366 px. The 320 px sweep also checked page width, API tables, the first source panel and 44 px targets for the guide links and source toggles across 442 pages. Layout and Stage open their own viewport.

Manuscript leads at first paint. The page links each demo’s styles from Vite’s static import manifest so the example holds its place while JavaScript loads. Threshold keeps the first action in view. Exchange preserves the visible state when the controls become interactive. The final layout traces flagged one shift as the desktop Button page loaded its font (0.044, previously 0.186).

### What the checks covered

The Blessing UX 0.2.0 layout check found no faults on the four sampled pages at 320 and 1366 px. Keep the shared type scale pending a wider review. Keep the Alert status edges alongside the labels and the repeated Snippet type beside each name for lookup.

Measured all six palettes and three moods on the chapter Button in three variants at rest, on hover and while held. Across 162 combinations the lowest text contrast was 4.515:1, Megumi in Daylight while held. The lowest measured select border contrast was 3.777:1. The chapter, variant, source toggle and guide link kept a 2 px focus outline in forced colors.

All 484 demo files type-checked against the published blessing-ui 0.16.0. The demo runs in the workspace so the reader can try Expressions. The copied examples use the released API.

The catalog, Button and Excerpt flows passed in both languages in Chromium, Firefox and WebKit. With JavaScript disabled, both catalogs exposed every export and the Alert demo loaded its styles. At 320 px, full-page axe checks on those six routes plus Alert, Tabs and Timesheet reported no violations for the selected WCAG A and AA rules in all three moods.

The Chromium sweep passed on 588 pages and all 51 interaction flows passed. The axe suite reported zero serious or critical violations across its checks on 537 routes in Daylight and Night. The reduced-motion check passed on 442 component pages.

These are automated checks with simulated touch and keyboard input. No participant, physical phone or assistive technology session took place. Ask readers to find who signs off next, return to their search, then predict what happens to a passage after closing the reader. Keep their answers in private research storage.

## M17–M22 · Find the next component in Bahasa Indonesia

A reader marks a chapter as read, then looks for a way to undo the change. Another reader searches for “persetujuan” to see who reviews a timesheet. Both need to keep their language as they move between a task, its code and a working screen.

| Moment | Lead and reason | Supporting roles |
| --- | --- | --- |
| 17 · Find a task | Threshold lets readers enter by Indonesian task or export name. | Manuscript keeps group labels familiar. Exchange restores the same query and group across languages. |
| 18 · Enter a value | Exchange makes the effect of each choice explicit. | Threshold names the first input. Manuscript places the relevant property beside the example. |
| 19 · Move between views | Threshold names the way in and out. | Manuscript keeps the current section visible. Exchange explains where focus or selection goes. |
| 20 · Interpret a result | Manuscript pairs a quantity with the question it answers. | Threshold identifies the comparison. Exchange distinguishes a displayed result from a saved change. |
| 21 · Follow a conversation or passage | Manuscript keeps the person, message or media position in view. | Threshold gives the reader a starting point. Exchange identifies the result of the interaction. |
| 22 · Verify the journey | Exchange checks what the reader reaches after switching languages or going back. | Threshold checks keyboard and touch access. Manuscript checks the same examples, imports and API in both languages. |

Keep the two existing lessons. Each new guide must have its own Indonesian task and usage notes. Share the runnable example and displayed source with English. Keep the API names, group URL values and saved preferences stable. Verify with the docs build, browser journeys, accessibility and motion sweeps, and the packed consumer check.

### From a search to a working example

Type “persetujuan berikutnya” in [Komponen](../apps/docs/id/components/index.md). Open [ApprovalFlow](../apps/docs/id/components/approval-flow.md) and decide as Ana. Follow the link to [Lembar waktu](../apps/docs/id/blocks/timesheet.md) to see where a reviewer fits in a working screen. Go back twice to recover the search.

All 440 guides now have an Indonesian task and usage notes. Button and Excerpt retain their own lessons. The other 438 guides share their demos, imports and API with English. The shorter Indonesian notes explain what to try and which property or event matters. Most demo interfaces and the original API descriptions remain in English. The renderer marks those passages for readers using language-aware tools.

Threshold leads the filter layout because readers need a stable starting point. Reserving space for “Atur ulang” prevents a 56 px jump while the typeface loads at 320 px. Manuscript keeps each group and its tasks together. Exchange restores the query and group before showing the cards, including on a slow response. Without JavaScript both catalogs still expose all 446 exports.

### What changed on the wire

Both catalogs carry tasks in both languages so the same words work after a language switch. The global search loads only the current language on demand. Measurements compare production files with main at `45c01aaa` using gzip level 6. Each search previously downloaded the same combined index.

| Resource | Before, bytes | After, bytes |
| --- | ---: | ---: |
| Indonesian catalog HTML | 19,515 | 27,111 |
| English catalog HTML | 19,430 | 27,005 |
| Indonesian search | 556,681 | 338,853 |
| English search | 556,681 | 444,283 |

The packed consumer stayed within budget. A single Button used 1,672 bytes of JavaScript and 4,427 bytes of CSS after gzip. The full consumer used 404,898 and 89,778 bytes respectively. Public demo files passed type checking against the published blessing-ui 0.17.0.

### What the checks covered

The production build generated 1,080 pages. A scan of 43,369 local links from Indonesian component pages or pointing into the component reference found no missing pages or unexpected routes into the English catalog or guides. The scan excluded the language switch itself. Of 2,825 links with fragments, 112 distinct page and fragment pairs had no matching anchor. All 112 were inside shared demos and already present in English, such as a sample author’s profile. All guide navigation anchors resolved.

At 320 px the search field ended 333 px from the top, previously 357 px. At 1366 px it stayed at 301 px. Blessing UX 0.2.0 reported no layout or state faults in the final catalog traces at either width while typing “persetujuan” and reloading. A separate delayed response confirmed the matching group no longer jumped into place as the last cards arrived.

The Indonesian catalog and ApprovalFlow passed the automated text contrast check in all 18 palette and mood combinations. The same example inherited Continuity, Composition, Dialogue and Narration in turn.

With source examples expanded, the 441 Indonesian component routes passed overflow checks at 320, 360, 768, 959, 1024 and 1366 px. The measured catalog controls, guide links, related block links and source actions met the 44 px target. The reduced-motion sweep covered all 880 guides in both languages, with the existing exceptions for essential progress indicators.

The component journey passed in Chromium, Firefox and WebKit. It checks keyboard search, simulated touch, returning from Timesheet and switching languages with filters set. WebKit needed the test to wait until the language menu was visible before focusing its link. Five repeated round trips then passed. The broader Chromium checks covered navigation, saved preferences, installation, Expressions and block previews.

Axe reported zero serious or critical findings across 442 routes in light and dark modes. It checked the content of both catalogs and the preview regions on Indonesian component pages with inline demos.

These were automated checks. No participant, physical phone or assistive technology session took place. Ask Indonesian readers to find the next reviewer and return to their search. Watch where the English example or API interrupts them. Store responses privately.
