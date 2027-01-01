# Did the experiments reach the components?

The findings and inventory below describe the original audit at `5935c535`. See [what changed in M55–M59](#what-changed-in-m55m59) for the repairs, repeat measurements and remaining work.

## Baseline

**Partly.** A reader can switch Expressions across the entire Svelte catalog. A reader can also see “Copied” after both copy methods fail, or lose sight of the shift they selected in forced colors. Those outcomes break the promise made in the experiments.

This audit covers **446 public Svelte components** at `5935c535`. It compares the workspace source and built documentation against the [design review process](../DESIGN-LANGUAGE.md#design-review-process), [four Expressions](expressions.md), [migration decisions](migration.md) and [revalidation](revalidation.md). It covers the package components used in the examples. Blocks, the archived Vue source and the npm tarball have separate scopes.

Open the [component inventory](component-inventory.html) locally in a browser. Search for a task, filter by result or inspect the evidence for one export. Each entry gives the task, leading principle, implementation path, changes from Continuity, focus and motion observations, contrast coverage, source links and a next check. The next check is a proposed test. Only the observations describe tests already run.

| Result | Exports | How to use it |
| --- | ---: | --- |
| Confirmed gap | 26 | Reproduce the failure or measured design mismatch below. Several share one cause. |
| Inherited risk | 10 | A direct dependency failed elsewhere. Exercise that dependency in this example. |
| Review signal | 216 | Inspect a small target, nested cues or a treatment that looks identical at rest. |
| Limited evidence | 194 | The sampled checks produced none of the above classifications. Task completion remains open. |

A component gets the first applicable result in that order. Evidence filters overlap. Neither the 26 nor the remaining 420 represent a conformance score.

## What should survive a change of Expression?

A writer saves private draft 5. Maya still has revision 4. A worker corrects Friday’s hours. Bayu still needs to receive and approve them. In both cases the reader needs the right subject, the consequence of one action and an honest account of what remains. The [review](pilot/README.md) and [records](records.md) experiments give us examples of those obligations.

**Manuscript leads** when the person compares facts. Threshold places the decision where the relevant facts are visible. Exchange associates the outcome with the correct record. A chart can leave the action to its containing block.

**Threshold leads** when a choice changes the result. Manuscript identifies the affected item. Exchange distinguishes focus, selection and completion.

**Exchange leads** when a person waits for an answer. Manuscript keeps the prior state visible. Threshold limits recovery to the unfinished action. A receipt alone needs no button.

The [six threads](../DESIGN-LANGUAGE.md#the-six-threads) change what counts as success here.

| Thread | Decision in this audit |
| --- | --- |
| Art and love | Preserve the work and its identity through a change of appearance. Keep the same selection and input nodes. |
| Archetype and authenticity | A familiar check mark must still tell the truth. Verify the state it represents. |
| Possibility and commitment | Highlighting an option, selecting it and sending it have different consequences. Test interruptions between them. |
| Consumer becoming creator | Someone copying an example needs a usable way to recover from a blocked copy. |
| Belonging and voice | A reset or a newer choice withdraws the previous intention. Recovery must also respect private drafts and masked secrets. |
| Comparison and self-worth | Keep dates, units and denominators visible. Let people check a difference before anyone assigns responsibility. |

## How far the visual language reached

The [source inventory](migration.mjs) found 416 direct implementations, 29 forwarding components and one context boundary. The older migration table records 415 and 30. [Button](../packages/svelte/src/components/BlessButton.svelte) now owns its control. Four internal helpers belong to their parents.

| Implementation | Count | Judgment |
| --- | ---: | --- |
| Button, Card, Alert | 3 | Individual treatments align with the original decision, subject and feedback roles. The review pilot exercises them together. |
| [Form](../packages/core/src/styles/form-expressions.css) | 9 | Labels, answer regions and choices have specific rules. Selection still disappears in forced colors. |
| [Navigation](../packages/core/src/styles/navigation-expressions.css) | 12 | Specific rules reach panels, headings and current destinations. Test every wrapper at the visible panel. |
| [Data](../packages/core/src/styles/data-expressions.css) | 42 | Keeping presentation at the edge protects comparisons. TreeTable joins this family through forwarding. |
| [Shared panel, control or text](../packages/core/src/styles/component-expressions.css) | 305 | 249 panels, 35 controls and 21 text components share a treatment. The example must still supply a meaningful sequence. |
| Neutral layout or mark | 45 | 23 layout helpers and 22 marks deliberately keep their geometry. A decorative icon needs no extra frame. |
| Forwarded | 29 | Follow both props to the visible component. Each inventory entry names the measured owner. |
| ClientOnly | 1 | Check the fallback and browser content. A root-style comparison has no meaning here. |

Across both widths **397 exports produced four distinct style sets**. At 320 px, **325** changed precisely the four corner radii, shadow and font family across the sampled states. This includes specialized data views as well as shared frames. The result measures which properties changed. It says little about whether a person understood the outcome.

| Expression | Approved role at rest | What reached the shared components | What still needs a task check |
| --- | --- | --- | --- |
| Continuity | Keep the subject stable while the state changes. | The base geometry remains. The optional cue is `bless-follow`. | After saving, can the reader still identify the same chapter or shift? |
| Composition | Make comparison possible in adjacent regions with one frame per decision. | Inset edge and smaller corners, or heavier text. The cue is `bless-frame`. | Can a reader compare the original and correction when the regions stack? |
| Dialogue | Put an answer beside the prompt it belongs to. | Leading edge and reply corner, or dotted emphasis. The cue is `bless-answer`. | Does the failure identify the recipient and the one action left? |
| Narration | Read from subject to consequence to action. | Reading type and a closing rule on panels. The cue is `bless-read`. | Does the status precede the retry in reading order? |

**Keep the quiet components quiet.** The [List rules](../packages/core/src/styles/data-expressions.css) already collapse matching row shadows. The Composition demo shows one outer frame with row separators. Yet 110 demos ran simultaneous Composition cues on a parent and child, including List and ListItem, Accordion and Collapsible, and Thread and Message. Some represent separate choices. CopyButton and its button occupied the same 64 × 44 px area and both ran a cue. Inspect that pair first against [one frame per decision](expressions.md#give-each-decision-one-frame). Preserve independent child choices and focus outlines.

**Look at the effect at rest.** Label already uses the requested bold weight. The Form example supplies its own width constraint. Both produced three distinct sampled styles. A font inherited by SlideItem, TabPanels or InfiniteScroll can also make a neutral helper appear to change. These observations alone do not justify adding decoration.

## What failed and how to repeat it

### 1. A newer choice loses to an earlier operation

**Threshold leads** because the latest choice determines what may happen. Manuscript keeps the chosen subject and preview together. Exchange must retire an obsolete result. This is the interruption rule from [project recovery](recovery.md).

| Component | Reproduction | Observed result | Acceptance check |
| --- | --- | --- | --- |
| [PlaceSearch](../packages/svelte/src/components/BlessPlaceSearch.svelte#L109-L160) | Search for Kopi, wait for suggestions, replace with Studio, then press ArrowDown and Enter within the debounce window. | Kopi Tuku Cipete was committed. The new search was cancelled. Old options stay selectable until the timer fires. | Invalidate results as soon as the text changes. Enter can choose only a result for the current query. |
| [CsvImport](../packages/svelte/src/components/BlessCsvImport.svelte#L137-L139) | Hold the first file’s `text()` promise. Choose a second file, wait for its preview and release the first. | The input named the second file while the table displayed the first file’s rows. | The filename, columns and rows must belong to the same selection after either completion order. |
| [Form](../packages/svelte/src/components/BlessForm.svelte#L87-L148) | Use an async Standard Schema validator. Submit a valid handle, reset before validation resolves, then release a successful result. | Reset cleared the visible fields. The submit callback received the old values. Reset clears errors while the pending attempt remains live. | After reset, an obsolete success cannot submit and an obsolete failure cannot refocus a cleared field. |

Chromium and Firefox reproduced the first two on the English and Indonesian built pages. Form used a controlled English fixture in both engines. Only the preview and local callback were exercised. No file was imported or form sent to a service.

### 2. A failed copy earns a success message

**Exchange leads** because the reader needs to know whether it is safe to paste. Manuscript keeps the intended value available. Threshold offers a deliberate retry or manual selection where disclosure is safe.

On the built pages at 320 px, make `navigator.clipboard.writeText` reject and `document.execCommand("copy")` return false. Focus the copy control and press Enter. In Chromium and Firefox, in both languages, **all nine examples confirmed success and lost focus from the trigger**.

- CopyButton, CodeBlock, CodeTabs and Gherkin confirmed copying content. The Indonesian Gherkin example also retained English feedback.
- ApiKeyField, MessageFeedback and PaletteViewer confirmed copying a value.
- ShareBar and the MarkdownPreview heading action confirmed copying a link.

The [shared helper](../packages/core/src/utils/copyText.ts#L3-L16) selects a temporary textarea, ignores the false return and removes the focused element. The caller sees a resolved promise. Require evidence of a successful copy, keep focus on the initiating action and use the [manual recovery decision](copy-code.md). A masked key must remain private. Recheck ApiEndpoint, ArtifactPanel, CommitList and RequestInspector through their embedded controls.

### 3. Selection disappears when the system supplies the colors

**Threshold leads** because a reader must know what they are about to change. Manuscript supplies the names and dates. Exchange keeps the current state recognizable after focus moves.

Run `node design/pilot/records.mjs`. The [forced-colors assertion](pilot/records.mjs#L143) failed on two runs. This contradicts the earlier [records result](records.md#proof-and-limits). In Chromium at 320 px with forced colors active, repeat the following on the English and Indonesian examples in all four Expressions.

- Toggle **Checkbox** and select one **DataTable** row. The check stroke and mixed-state fill resolve to white against white. The underlying checked and indeterminate states still change.
- Move between **Radio** options in **RadioGroup**. The selected dot blends into its background. The **Switch** thumb also disappears.
- Choose Megumi in **PaletteToggle**, then Tab to Utaha. All six buttons have accessible names and titles. The visible dots become alike and the current choice becomes indistinguishable when focus moves.

Restore a visible shape in contrasting system colors and verify focus separately from selection. Repeat through ConsentBanner, DeviceTile, FeatureFlags, OnboardingChecklist, Poll and Questionnaire. Those six use affected controls directly.

[Phase 26.2](revalidation.md#phase-262--choosing-a-palette-without-color) specifically rejected reliance on color and hover titles. The [package picker](../packages/svelte/src/components/BlessPaletteToggle.svelte) still has six 20 px button boxes. The [reference](../apps/docs/components/palette-toggle.md) describes the picker as the one on the site, although the docs now use a compact chooser. Keep visible names, an unmistakable selected state and full targets inside the compact interaction.

### 4. The visible image viewer ignores its local setting

**Manuscript leads** because the enlarged image is the subject. Threshold keeps the local choice scoped to that viewer. Exchange must respect the viewer’s motion preference.

Open [Lightbox](../packages/svelte/src/components/BlessLightbox.svelte#L136-L144) in a Composition section with motion enabled. Set the component to Dialogue with motion off. In the source fixture the [wrapper](../packages/core/src/styles/components/BlessLightbox.css) received Dialogue and off, but `display: contents` left it at 0 × 0. The visible 288 × 236 px Modal panel remained Composition with `bless-frame`. Reversing the settings left the visible panel silent despite the local opt-in.

Forward both choices to the panel that renders the viewer. Verify with local settings cleared and system reduced motion active. Independent controls must continue to inherit from their own scope.

### 5. A status mark or action can be hard to find

**Exchange leads** for PasswordMeter. Manuscript retains the rule text and Threshold lets the person edit. In Golden Hour the [passed-rule check](../packages/core/src/styles/components/BlessPasswordMeter.css) measured **1.177 to 1** with `#c0e722` on `#f6e7d4` at both widths. The rule text remains legible. The check is the visible indication of which rule passed. Give it enough contrast or visible status words. ReadReceipt’s double check measured 3.719 to 1 and repeats adjacent words. Watermark at 1.225 to 1 is decorative. Neither was counted as a body text failure.

**Threshold leads** for the targets below. Manuscript keeps the target with its subject. Exchange confirms which item changed. The [library minimum](library-readiness.md#8--reach-the-intended-action) is 44 CSS px on coarse pointers and 32 otherwise.

| Target | Measured CSS px | What a miss can change |
| --- | ---: | --- |
| PermissionMatrix role checkbox | 17.59 × 17.59 | Access for the wrong role |
| SeatPicker seat | 22.39 × 22.39 | A neighboring reservation |
| PaletteToggle swatch | 20 × 20 | Site appearance |
| ColorSwatches swatch | 28 × 28 | The chosen shade |
| KeyValueEditor remove | 28 × 28 | Which entry survives |
| Thread reply toggle | 19.19 high | Which replies remain visible |
| ReadReceipt retry | 24 high | Whether delivery is retried |

All 112 combinations of seven controls, two widths, two languages and four Expressions gave the same hit pattern. The center and four points 2 px inside each edge hit the control. The four points 1 px outside missed. These are measured departures from the design target. WCAG exceptions, surrounding spacing and real device accuracy need separate evaluation.

## Evidence and limits

### Built site

The [readiness scan](readiness.mjs) ran against the built English pages. A local adaptation used Indonesian paths, the locale separator in ClientOnly and the corresponding full-screen demos. Layout and Stage use their full-page examples. Shared routes can exercise several exports at once.

| Chromium, reduced motion | Routes | First focusable control retained | Routes with a small box after accounting for choice labels |
| --- | ---: | ---: | ---: |
| English, 320 × 640 touch | 440 | 346 | 188 |
| Indonesian, 320 × 640 touch | 440 | 346 | 187 |
| English, 1366 × 840 mouse | 440 | 346 | 132 |
| Indonesian, 1366 × 840 mouse | 440 | 346 | 132 |

Across 1,760 page visits and 7,040 Expression states the checks found no page overflow beyond the 1 px tolerance, preview inheritance error, lost tested focus or changed tested value. Textarea also kept a backward selection. The scan focuses the first available control programmatically. It cannot establish complete keyboard order or exclude clipping within a panel.

The [previous snapshot](library-readiness.md#8--reach-the-intended-action) recorded 190 touch and 134 mouse routes with small boxes after accounting for choice labels. This is a baseline comparison across revisions. Dynamic content and inline links affect the count. No production change was made during this audit.

### Isolated workspace examples

A local Vite fixture mounted the Svelte demos against the workspace source with the package CSS, transitions disabled and providers at application and section level. Instrumentation marked roots and passed local options to the component under review. Available widths were 260 and 460 px in 320 and 1366 px viewports. Hosts were supplied for globally mounted feedback. Panels were opened where needed for the owner check. The private fixture and raw observations stay outside the repository.

- **Visual ownership.** Follow forwarding chains to the measured owner. Compare 33 computed properties across the first visible surface and its owned descendants, up to 90 nodes, excluding independently owned children. Check all four Expressions, then set application Narration with motion on, section Composition with motion off, local Dialogue alone, local motion on alone, then clear overrides. Attributes agreed on all 445 mounted owners. Only 444 had a visible box. Lightbox explains the difference. In the inventory, `cornerRadius` groups any changed corners.
- **Content at rest.** With reduced motion and application motion disabled, cycle from Continuity through the other three Expressions and back. Compare the initial demo within each width, including normalized DOM text, control identity, values, checked and disabled states, selected ARIA attributes and table text. Across 892 runs no sampled difference appeared. Per width, 438 demos supplied text, 354 had control or state-bearing nodes and 53 had nonempty table text. This includes supporting demo content and hidden text. It cannot establish visibility, reading quality or the result of a later action.
- **Motion.** 394 owners carried all four expected [named cues](../packages/core/tokens.css) and restored a local cue. No sampled owner retained an Expression cue under system reduced motion. Field, Form, RadioGroup, InputGroup and PhoneInput rely on an inner control for feedback. Separately, 418 initial demos produced all four expected animations somewhere in the document. Disabling Expression motion cleared the named animations on every sampled switch.
- **Keyboard and reach.** A fresh Tab at 320 px reached a stop in 359 demos. None of those stops lost focus through the switches. The stop can belong to the example harness. Within measured owners, 315 allowed a direct focus check at each width. A separate hit test considered containing labels, the target center and one pixel beyond the shorter dimension. It flagged 170 examples on touch and 108 with a mouse, 172 distinct exports. The inventory lists sample selectors and dimensions, including nested controls. Only the seven built-site targets above received the stricter nine-point confirmation.
- **Contrast.** At each width the scan cycled through six palettes, three moods and four Expressions. It sampled direct HTML text over simple opaque backgrounds, following transparent ancestors. 327 owners yielded samples in all 72 combinations, Checkbox, Radio and Switch in 54, and 116 in none. The scan collected 316,620 narrow and 317,592 wide readings including repeated colors. It omits SVG marks, images, gradients and many layered surfaces. It cannot certify whole components.
- **Blessing UX 0.2.0.** Token checks passed on 11 targeted sheets. PaletteToggle layout checks in forced colors flagged desktop prose at 117–120 characters in English and 106 in Indonesian. They found no narrow layout fault despite the invisible choice. State recordings also flagged movement and the absence of a query in the URL. Those diagnostics need separate attribution. Publishing a location query in the URL would require a privacy decision.

### Existing regression checks

Use a built site on port 4173 for the site checks. The pilot scripts exercise their own scenarios. The commands below repeat the repository checks. The targeted failure injections and extra catalog measurements above used local fixtures.

| Check | Observed result |
| --- | --- |
| [Source coverage](migration.mjs) · `node design/migration.mjs --remaining` | All 446 exports participate. |
| [Pilot inventory](pilot/inventory.mjs) · `node design/pilot/inventory.mjs` | 438 server examples plus AudioPlayer, ReadingProgress and ScrollTop after mount. |
| [Interaction flows](../e2e/interact.mjs) · `node e2e/interact.mjs chromium` | 51 passed. |
| [Reduced motion](../e2e/motion.mjs) · `node e2e/motion.mjs` | 880 pages passed. |
| [Review](pilot/review.mjs) · `node design/pilot/review.mjs` | 32 save paths, eight deferrals and four declined edits passed. |
| [Forms](pilot/forms.mjs) and [navigation](pilot/navigation.mjs) | 24 layout and axe cases each. Forms also passed 72 invalid-state contrast combinations. |
| [Records](pilot/records.mjs) · `node design/pilot/records.mjs` | Failed twice at the forced-colors check. Later assertions in those runs remain unverified. |
| [Delivery](pilot/delivery.mjs) · `node design/pilot/delivery.mjs` | 48 bilingual recovery paths and 16 axe scans of unresolved states passed. |
| [Held press](home/check-held-press.mjs) · `node design/home/check-held-press.mjs` | 48 mouse and 48 touch releases blocked during loading. Fresh presses worked. |

These are automated observations with targeted source and screenshot review. No participant sessions, screen reader sessions, physical touch trials, exhaustive visual review of every state, release performance run or package publication took place. The inventory records the open task for each component.

## Recommended order

1. Protect the current decision in Form, CsvImport and PlaceSearch. Add controlled interruption tests before changing the handlers.
2. Make the clipboard result truthful and restore focus. Cover all nine direct examples and the four consumers.
3. Restore visible selection and rule status. Run the records pilot and test the package palette chooser against the compact docs interaction.
4. Forward Lightbox choices to the visible surface. Check the seven confirmed targets and review coincident cues starting with CopyButton.
5. Work through the remaining inventory by task. Pair each high-consequence interruption with a keyboard, forced-colors and reduced-motion run. Ask participants to explain what changed and what remains before calling the story complete.

## What changed in M55–M59

The reader can change their mind while work is pending, tell whether a copy succeeded and recognize the selection after focus moves. The following checks revisit the failures above. The inventory stays at the original revision so the comparison remains reproducible.

| Decision | Design judgment | Repeat check |
| --- | --- | --- |
| M55 · Change a choice while waiting | **Threshold** gives the newest submit, reset, file, paste or query priority. Manuscript binds the preview to its source. Exchange discards obsolete feedback. | [Interruption tests](../packages/svelte/src/components/decisions.test.ts) cover both successful and invalid late results. Chromium and Firefox kept the second file’s rows and the Studio query in both languages. Reset prevented the old callback in the English fixture. |
| M56 · Decide whether to paste | **Exchange** requires a confirmed write. Manuscript preserves the intended source and keeps secrets masked. Threshold offers retry or manual code selection. | With both copy methods blocked, the original nine examples and the ArtifactPanel and ShareAccess toolbars reported failure and retained focus in 44 of 44 runs across two languages and two engines. Four embedded actions also reported failure in the English fixture. [Regression tests](../packages/svelte/src/components/clipboard.test.ts) cover retry, private values and late results. |
| M57 · Identify a selection | **Threshold** separates focus from selection. Manuscript names each palette in the compact chooser. Exchange marks the active choice and reports which password rules passed. | The records pilot went from two failed runs to 24 passing layout and axe cases plus keyboard, forced colors and touch checks. At both widths the palette mark survived Tab and Escape returned focus. The password check rose from 1.177 to 1 in Golden Hour to at least 13.07 to 1 across 72 palette, mood and Expression combinations per width. |
| M58 · Follow the visible subject | **Manuscript** puts the frame on the image panel and the action on the actual button. Threshold scopes the override. Exchange gives one cue per copy action and respects independent motion settings. | The open Lightbox panel followed Dialogue with motion off, Narration with motion on and inherited Composition after clearing the override. [Expression tests](../packages/svelte/src/components/expression.test.ts) cover both forwarding paths. All 880 component pages passed reduced-motion checks. |
| M59 · Reach the intended item | **Threshold** gives each control its own full target. Manuscript keeps the stage and legend in view when the seat map scrolls. Exchange shows which seat or permission changed. | All seven targets above went from below the minimum to at least 44 × 44 CSS px on touch and 32 × 32 with a mouse. All 112 nine-point checks passed across both languages, both widths and four Expressions. [Built-site tests](../e2e/components.mjs) also tap label edges, toggle by keyboard and select a seat beyond the initial viewport. |

The packed Svelte consumer grew from 405,791 to 407,380 gzipped JS bytes and from 89,842 to 89,985 gzipped CSS bytes. The limits remain 430,000 and 90,000 bytes. The button alone stayed at 1,672 JS and 4,427 CSS bytes. Only **15 CSS bytes** remain for the full package.

The final build passed the bilingual docs walkthrough and 51 Chromium interaction flows. The targeted axe run covered 72 pages in light and dark themes and reported zero serious or critical violations.

These are automated checks with selected visual review. Participant sessions, screen reader use and physical touch trials remain open. The 216 review signals still need individual decisions, including which simultaneous cues represent independent actions.

## Finding the decision again

The [M60 and M61 follow-up](component-review.md) revisits the 216 review signals from this snapshot. Use it alongside the inventory to distinguish confirmed changes from cases that still need a task or participant check.
