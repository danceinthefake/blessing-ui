# Phase 26 · Revisiting the design decisions

[What to build first](#phase-266--what-to-build-first) · [Five tasks to try with readers](participant.md#phase-26--try-the-revised-previews)

## Phase 26.1 · Where does the next step land?

**Keep both B choices.** [Story panels](http://127.0.0.1:4291/#b) still gives the railway and the promise room of their own. Shorten the opening when they stack. Keep [Under each shift](http://127.0.0.1:4291/?lang=id#reconcile) at every width. Each reason still belongs beside the hours it explains. The [other layouts](README.md#decisions-and-alternatives) remain available for comparison.

### The train arrived before the invitation

On a 768 × 840 tablet, the railway filled 384 pixels. A reader could see **Told like a Story** and **For Everyone**. The first invitation to do something started 81 pixels below the screen. The layout audit found no overlap. Everything had enough room, including the illustration.

**Threshold leads here.** The thread *Consumer becoming creator* asks when a visitor can try the library. Keep the train in frame, cap the stacked scene at 232 px and tighten the space around the title. All three alternatives share the shorter invitation, “Show people what changed and what they can do next.” Only B changes its framing.

In Chromium, the bottom edge of **Get started** moved up far enough to leave both actions fully visible in each of these viewports.

| Viewport in CSS pixels | Before, measured from the top | After |
| --- | ---: | ---: |
| 320 × 640 | 755 px | 632 px |
| 360 × 720 | 775 px | 660 px |
| 768 × 840 | 975 px | 739 px |
| 1366 × 840 | 638 px | 614 px |

### The jump skipped the example

In the [playground](http://127.0.0.1:4291/#playground), choose Narration on a phone and press **Jump to preview**. The browser used to center the entire result, including its source code. At 320 × 640 the Chapter and Shift handover choices landed 512 px above the screen. Keyboard focus had reached the right section.

**Exchange leads here.** Someone who changes an Expression needs to see what it did to the passage. The jump now places the choices about 28 px from the top in Chromium and Firefox. **Back to settings** returns to Appearance. The homepage uses the same behavior because Firefox could leave the demo settings partly below the screen after **Try a component**.

The [earlier spacing warning](copy-code.md#evidence) was partly a measurement problem. The collector counted the painted palette dots as empty space. Painting each dot on its button keeps the 28 px color sample and 44 px target. We also put the animation switch beside the Expression choices, grouped both comparison links after the settings and left 40 px between settings and result.

### When repetition matters

**Manuscript leads here.** Bayu sees 22 hours twice. Wednesday lost an hour and Friday gained one. Removing either total would hide the fact that the week stayed level. In a 360 px Indonesian panel, the two reasons still take two lines each under their shifts. Keep both totals, each day once and each reason with its shift.

In the [Excerpt reference](http://127.0.0.1:4291/#excerpt), two settings default to `false`. One starts the passage collapsed. The other lets the component decide when to show controls. Keep both values and explain their different effects. The two previously unspecified defaults now say what will be absent.

### What we checked

The [Phase 25 report](validation-report.md) left the artwork and playground spacing open. We revisited those decisions with Blessing Agent UX 0.3.0 and added a browser check for the part a layout snapshot missed.

- **Layout.** Compare Chromium captures of Story panels, playground, Excerpt, the project and Indonesian corrections at 320, 360, 768 and 1366 px wide, each 840 px tall. The 12 initial findings covered four spacing warnings and eight repeated reference values. All 20 revised layouts passed. Both changed stylesheets passed the token check.
- **Judgment.** The 24 remaining review prompts repeat across widths. Keep the labels identifying the framework, live example, shift owner and week, component export and guide steps. Keep the diagonal edge framing the train and the fade signaling that more of the passage is available.
- **Changes and reloads.** At 360 and 1366 px, switch the homepage to Timesheet and Dialogue, try a 7rem Narration handover in the playground, and change Indonesian corrections to English and check both reasons in B. The six journeys and their reloads produced no recorded state faults. Separate keyboard checks covered 16 journeys and 32 dialog round trips.
- **Navigation.** Chromium and Firefox each checked both homepage actions and the demo at 12 sizes, including both sides of the 800 and 920 px breakpoints. At the nine stacked playground sizes, the check follows both jumps and the next Tab stop.

#### Repeat the checks

From the repository root with Node.js 26, pnpm and Playwright Chromium and Firefox installed, run the focused checks. Each starts its own preview.

```sh
pnpm --filter blessing-ui build
node design/home/check-layout.mjs
node design/home/check-layout.mjs --firefox
for study in check check-views playground learning check-reconcile check-reference check-motion check-links check-keyboard
do
  node "design/home/$study.mjs" || exit 1
done
```

For the paired audit, use the Blessing Agent UX 0.3.0 layout collector after fonts load and install the state recorder before navigation. Compare the same routes and sizes against commit `fc06eef4` with `audit-layout` and `audit-states`, passing the earlier capture to `--before`. Check the first screen and the destination of each jump separately.

These browser checks leave the [participant questions](REPORT.md#what-to-test-with-people-next) open. Watch where a developer goes first and ask the person playing Bayu to explain the unchanged total before offering a hint.

## Phase 26.2 · Choosing a palette without color

**Keep all six palettes and Megumi as the default. Give every color a visible name.** Open the [playground](http://127.0.0.1:4291/#playground), select Megumi and press Tab. Megumi still colors the passage. Utaha is the choice that Space would apply next. Both facts should be clear at a glance.

### When the dots disappeared

The old legend named the current palette. The other five buttons had accessible names and hover titles, but someone looking at a touch screen had to guess which dot meant Izumi. In Chromium's forced-colors mode, the dots disappeared entirely.

Blessing Agent UX 0.3.0 flagged four of the 15 pairs in color-vision simulations. Megumi could resemble Utaha or Michiru. Izumi could resemble Michiru or Tomoya. Changing those hues would still leave six anonymous buttons when the system replaces their colors.

**Threshold leads.** A developer can now find Izumi before changing the example. Each button shows its name beside a smaller color sample. The whole target remains at least 44 × 44 CSS pixels.

**Exchange supports the next step.** A heavier name and a ring around the sample mark the active palette. The keyboard outline follows the whole button. In forced colors, the samples give way to names alone. A double underline marks the selected Expression, palette and passage while the outline moves on.

### What the same test means for a story

**Manuscript leads when the reader compares edits.** In [Chapter](http://127.0.0.1:4291/#chapter), the two revision tints also scored low for separation in Daylight and Golden Hour. Keep the **Original** and **Suggested** headings. They tell the writer which line Maya proposed even if the tints look alike.

In [Under each shift](http://127.0.0.1:4291/?palette=Eriri&lang=id#reconcile), the accent draws Bayu's eye to both changes. The signs explain why the total stayed at 22 hours. Keep the signed changes and the reasons. After both checks, the status still says approval is pending.

### What passed and where the margin is small

The new [browser check](home/check-colors.mjs) samples text, edges and keyboard outlines against their layered solid backgrounds in the playground and shift review. Each browser passed 918 readings across six palettes and three moods. The check compares unrounded ratios against 4.5:1 for text and 3:1 for control edges and focus. These are the lowest readings for the listed elements.

| Element | Appearance | Contrast |
| --- | --- | ---: |
| White Excerpt title on Megumi fill | Daylight | 4.515:1 |
| Selected Expression text | Megumi, Daylight | 4.928:1 |
| Changed hours and signed change | Eriri, Daylight | 5.211:1 |
| Palette name and keyboard outline | All palettes, Golden Hour | 13.078:1 |
| Excerpt footer focus outline | [Izumi, Night](http://127.0.0.1:4291/?mood=dark&palette=Izumi#playground) | 3.466:1 |

Megumi's filled title has very little room to lighten. Keep white on `#cc466a` and rerun the check if that fill changes. The decorative pink sample serves a different purpose. No shared palette tokens changed.

Chromium and Firefox each selected all six palettes by keyboard at 320, 360, 701, 920, 921 and 1366 px. Names stayed on one line. Chromium also checked forced colors at 320 px. The existing checks passed 432 block layouts and 5,832 standalone button samples. Across the block and new browser checks, the contrast audit covered 149 distinct foreground and background pairs. Comparing adjacent swatches and revision tints was a separate test.

#### Repeat the color checks

Use the same build and browser prerequisites as Phase 26.1. Set `SHOW_COLORS=1` to print the distinct sRGB pairs for the contrast audit.

```sh
node design/home/check-colors.mjs
node design/home/check-colors.mjs --firefox
for study in check-contrast check-button check-moods playground check-layout check-reconcile check-keyboard
do
  node "design/home/$study.mjs" || exit 1
done
```

Forced colors were emulated. On a device using a real contrast theme, ask someone to choose Megumi, move focus to Utaha and name the palette still in use before pressing Space.

## Phase 26.3 · The second tap

**Keep all four Expressions. Choose Continuity for reading progress.** Its marker can reverse halfway along the track. The reader should be able to reverse the decision just as easily, even with every animation turned off.

### The button moved away

In [The last train](http://127.0.0.1:4291/?slow=1#motion), mark the chapter as read. A moment later you remember a line you meant to revisit. Tap the same spot again.

At 500 px wide in Chromium, the second tap used to miss. “Read this session” took more room than “Still to read” and pushed **Mark as unread** 282 px left and 35 px down. Even in [Friday handover with animation off](http://127.0.0.1:4291/?passage=handover&motion=false#motion), the action dropped 33 px at 320 px wide. The track under the Continuity marker could move too.

**Exchange leads.** The reader needs an immediate answer and a chance to change it. Reserve room for the longer status in the toolbar, beside the track and beside the Dialogue question. One live status and all four samples update together. An unfinished cue has no say in the outcome.

**Threshold** keeps the next action under the reader’s finger. **Manuscript** keeps the passage title beside the result. From 360 px of viewport height, these three elements stay in view while the preferences scroll away. That leaves room to watch the last sample on a phone turned sideways.

### What the reader can still see

Each sample now describes the cue beside its selector. When animation is off, the caption describes what remains. A local **On** can override the shared switch. The system’s reduced motion preference takes precedence over both.

| Expression | At normal speed | With motion off or reduced |
| --- | --- | --- |
| Continuity | The marker travels for 140 ms. | Its position shows which end of the track you reached. |
| Composition | Two brackets close in over 240 ms. | The brackets frame the new status. |
| Dialogue | The question lifts for 120 ms, then the answer for 120 ms. | “Read?” and its answer sit together. Both are readable from the first update in either mode. |
| Narration | A line draws under the phrase over 240 ms. | The new phrase is already underlined. |

Keep the distinction between the [motion study](home/motion.md) and the [Excerpt playground](http://127.0.0.1:4291/?reading=composition#playground) visible. The study brings the brackets inward to focus attention on a short answer. The [shared Composition animation](../packages/core/tokens.css#L604) widens the frame around a passage. The playground now describes that motion accurately. Before applying the study to components, decide whether these two tasks warrant different directions. This pass leaves the shared styles untouched.

### How we checked the second tap

The Blessing Agent UX 0.3.0 state check recorded two layout shifts at 500 px but reported no fault. A direct touch check now taps twice at identical coordinates and verifies the result after each tap. It also compares the layout of the button, four stages, track and question before and after each change.

- Chromium and Firefox each passed 54 reversals across nine viewports, two passages and three motion settings. The checks include 844 × 390 landscape and both sides of the 760 px layout change.
- Both browsers exposed the expected cue timings and updated the live status by the next microtask. With motion off or reduced, the samples had no active animations. Chromium also reversed the action during slow playback and checked all four local overrides.
- Moving the captions beside their selectors cleared 14 proximity warnings across 320, 500, 880 and 1366 px layouts. The 500 px recording showed zero shifts after the change. Six layout and axe scans passed.

#### Repeat the motion checks

Use the browser setup from Phase 26.1.

```sh
node design/home/check-reversal.mjs
node design/home/check-reversal.mjs --firefox
for study in check-motion check-views check-expressions playground check-layout check-keyboard
do
  node "design/home/$study.mjs" || exit 1
done
```

These checks observe emulated touch, browser layout and DOM updates. A useful human check is to ask a reader using a screen reader to reverse a decision mid-cue and tell us which status they heard last.

## Phase 26.4 · The missing receipt

In the chapter rehearsal, we chose **Confirmation lost** and reopened the link. The preview had quietly switched to **Reply fails**. When we sent the edit, the example taught us to retry. In the exercise we chose, Maya already had the reply.

**Keep the exercise in the link. Start each visit with a fresh decision.** That distinction matters just as much when Rina sends hours to her shift lead. Checking whether Bayu received them is a separate step from approving them.

### What should happen next?

**Exchange leads.** Give the person an action that matches what they know about the first attempt. Try [Maya’s chapter](http://127.0.0.1:4291/?scenario=unknown&expression=dialogue&section=composition&diff=narration#chapter) or [Rina’s correction](http://127.0.0.1:4291/?scenario=unknown&expression=dialogue&section=composition&button=narration&approval=continuity#correction). Reload, make the first decision and follow the next action.

| What happened | Action | Total attempts after recovery |
| --- | --- | --- |
| The recipient never got it | Retry the saved reply or submission | 2 |
| Only the confirmation went missing | Check delivery | 1 |
| Delivery is still in progress | Finish the simulated delivery | 1 |

**Manuscript keeps the context.** The link remembers the scenario and the Expression choices. In the correction link, Dialogue applies to the application and Composition to the section. Rina’s Button uses Narration. Bayu’s ApprovalFlow uses Continuity. Each component follows one inheritance chain. If Bayu chooses **Inherit**, his review takes Composition from the section. Rina keeps Narration.

**Threshold marks the fresh start.** Open the API reference while writing a note in [Bayu’s review](http://127.0.0.1:4291/?approval=narration#timesheet). Closing it returns focus to the note with the text intact. Reloading starts a new exercise. Drafts, notes, attempts, receipts and decisions stay out of the link. Opening it cannot send a reply or approve hours.

### What we checked

- **Before and after.** The Blessing Agent UX state recorder found eight settings missing from the URL across the chapter, submission and review. Replaying the three journeys in Chromium with keyboard selection, a reload and two dialog visits each produced zero recorded faults. We used Indonesian, 260 px panels and 1366 × 780 or 360 × 780 viewports. Changing panel width deliberately moves the panels.
- **Recovery.** Chromium and Firefox each ran 12 journeys across the two stories, three delivery outcomes and widths of 320 and 1280 px. The checks cover attempt counts, independent overrides on handoff, clearing a private note, Back, invalid choices and restoring defaults.
- **Interaction.** The Indonesian delivery check measured 171 × 44 px. The four settings and three simulation choices passed the ergonomics check. The existing block checks passed 160 axe scans across inheritance, chapter, submission and review. Keyboard checks covered 16 journeys and 32 dialog round trips.
- **Reachability.** A finite model covered scenario selection, the first attempt, retry, check or finish, then receipt. Maya’s receipt ends the chapter. Bayu can enter review after receipt or directly, add a note and approve or return the hours. The model also includes dialog returns and fresh starts on reload. It found no deadlocks in 40 reachable states and 103 transitions. This result applies to the model alone.

#### Repeat the recovery checks

Use the browser setup from Phase 26.1.

```sh
node design/home/check-recovery.mjs
node design/home/check-recovery.mjs --firefox
for study in check-views check-inheritance check-chapter check-correction check-timesheet check-languages check-expressions check-keyboard
do
  node "design/home/$study.mjs" || exit 1
done
```

These are local simulations. A useful reader trial would pause just before **Check delivery** and ask what the recipient already has and what pressing the button will do.

## Phase 26.5 · Before Rina presses send

“Did Bayu get it?” appeared before Rina had sent anything. After Bayu received her correction, the page still asked the same question. The heading had turned a moment of suspense into a permanent doubt.

**Give the task a stable name. Let the status tell us what changed.** Repeat a fact when someone needs it to make a decision.

### One hour, two decisions

**Threshold leads when Rina is ready to send.** Open [Friday’s correction](http://127.0.0.1:4291/?scenario=unknown#correction) or [Koreksi hari Jumat](http://127.0.0.1:4291/?lang=id&scenario=unknown#correction). The week went from 22 to 23 hours. Rina can see who will review the request and that her reason goes with it. Two counters showing zero used to stand between her and that explanation.

**Exchange leads after she presses Save and submit.** Now the counters matter. If the confirmation goes missing, **Check delivery** finds one correction and one attempt. [Retrying a failed submission](http://127.0.0.1:4291/?scenario=failed#correction) leaves one correction and two attempts. The status confirms receipt and says approval is pending.

Switch to **Bayu’s review**. The table may have scrolled out of sight on a phone. Keep **Approve 23 h** so Bayu can see how many hours he is authorizing. The introduction still explains his role and Friday’s late handover after he acts. It used to tell him to make a decision he had already made.

### One word, one author

**Manuscript leads in [Maya’s chapter](http://127.0.0.1:4291/#chapter).** Maya explains her reading of the line. “Without ‘last’, I’d expect another train.” The comparison shows the proposed edit. The writer decides whether to take it. Keep the privacy reminder beside those choices because accepting an edit changes the private draft. Only the decision goes to Maya.

### What we checked

In Chromium, we measured from the top of the two-panel example to the top of **Save and submit** in Continuity. The settings above the example still take space on a phone.

| Viewport and block language | Before | After |
| --- | ---: | ---: |
| 1366 × 840, English | 345 px | 197 px |
| 360 × 840, Bahasa Indonesia | 897 px | 714 px |

The first revision left more space inside the mobile submission panel than between the two panels. Reducing the minimum height of the read-only counts from 44 to 32 px brought the inner gap down from 35.5 to 29.5 px. The panels sit 32 px apart. The Indonesian retry button remained 108 × 44 px.

- **Layout and interaction.** Blessing Agent found no faults in 20 paired layout checks and six state recordings across the chapter, correction and standalone review. We started in Continuity, switched to Composition by keyboard, reloaded and opened and closed the API dialog. The 14 timesheet snapshots also matched the two totals and Rina’s attributed explanation in the example data.
- **Judgment calls.** Keep the task labels because “One extra hour” and “One word later” leave the type of work open. The fluid gap aligns the introduction and panels. In Composition, the outer frame separates the editor from the writer and the inner border groups the two sentences. The dot joins two counts on one chapter record. The narrow review still uses eight type sizes across the preview and its controls. Revisit that range when reviewing shared typography.
- **Behavior.** The checks cover all four Expressions and both block languages. They verify that counts appear only after submission, that the status explains each recovery action and that the handoff preserves one correction. Chromium and Firefox each ran 12 recovery journeys including reloads.

#### Repeat the block checks

Use the browser setup from Phase 26.1.

```sh
for study in check-correction check-chapter check-timesheet check-recovery check-structure check-languages check-keyboard check-inheritance check-expressions
do
  node "design/home/$study.mjs" || exit 1
done
node design/home/check-recovery.mjs --firefox
```

These local simulations measure layout and behavior. To test understanding, pause at the receipt and ask a reader, “What has Bayu received, and what does he still have to decide?”

## Phase 26.6 · What to build first

**Start with Story panels on the English and Indonesian documentation homepages.** On a tablet a visitor can now see the railway, **Told like a Story**, **For Everyone** and both ways to begin. At 768 × 840, the bottom of **Get started** moved from 975 to 739 px. The next question is where that click should take them.

In [the preview](http://127.0.0.1:4291/#b) it opens the component catalog. In [the current docs](../apps/docs/.vitepress/islands/HomeBrochure.svelte), **Get started** and **Mulai** open installation. I recommend keeping those installation links for the first rollout. Developers can still browse components through navigation. Ask newcomers what they expect before they click, then compare that answer with where they land.

### What carries forward

The two B decisions stand independently. Use **Story panels** for the homepage and **Under each shift** for multiple corrections. Keep the [alternatives and comparison controls](README.md#decisions-and-alternatives) in the studies. Reopen the homepage if visitors miss the setting or the demo. Reopen the shift layout if reviewers can reliably match both reasons to their days in the more compact version.

Choose the [lead principle](README.md#choose-the-lead-for-each-moment) for each moment. Threshold helps someone begin, Manuscript keeps the relevant facts together and Exchange makes the result clear. All four Expressions must tell that story. Start with Continuity and offer Composition, Dialogue and Narration through the same application → section → component inheritance chain. Respect saved preferences, with Megumi and Daylight as the starting point for a fresh preview.

| Decision ready to implement | Why it matters | What to watch with readers |
| --- | --- | --- |
| [26.1](#phase-261--where-does-the-next-step-land) · Keep both actions visible and move focus to the start of the demo. | Centering the entire example once put the controls above the screen. | Can a newcomer find the example and make the first change unaided? |
| [26.2](#phase-262--choosing-a-palette-without-color) · Name all six palettes and distinguish selection from focus. | A system contrast theme can remove every swatch. | After Tab, can the person tell which palette is still active? |
| [26.3](#phase-263--the-second-tap) · Keep the target still and update the result immediately. Honor reduced motion over local animation choices. | The longer status moved the button away from a second tap. | Can someone undo the action on a phone and hear the correct final status with a screen reader? |
| [26.4](#phase-264--the-missing-receipt) · Restore exercise settings from the link. Start each visit with a fresh decision. | A missing confirmation used to turn into a failed send on reload. Checking delivery should keep one attempt. | Does the person know when to check and when to retry? |
| [26.5](#phase-265--before-rina-presses-send) · Keep a stable title, reveal counts after submission and repeat the total at approval. | Rina needs proof of receipt. Bayu needs to know how many hours he is approving. | Can each explain who acts next and what remains private? |

**Hold shared styling decisions.** Composition closes around a short status and opens around a passage. Compare those cues in context before standardizing either direction. Review the eight type sizes in the narrow review and its controls before adopting a shared scale. Keep the Megumi Daylight fill at `#cc466a`. White text measured 4.515:1, leaving little margin for lightening it.

### The first implementation

1. Update the shared [homepage](../apps/docs/.vitepress/islands/HomeBrochure.svelte) for [English](../apps/docs/index.md) and [Bahasa Indonesia](../apps/docs/id/index.md). Preserve the site base path, language and shell preferences. Keep `/guide/install` and `/id/guide/install` as the respective first destinations.
2. Make **Try a component** move to a working Chapter or Timesheet example. On the homepage, Maya receives revision 4 for review and the notes stay private. In the [later editing exercise](http://127.0.0.1:4291/?scenario=unknown#chapter), Maya receives only the decision about her suggestion and draft 5 stays private. Preserve that difference through failure and retry.
3. Extend the [docs browser check](../e2e/docs.mjs) to find the links by their localized names. Check both actions in the real navigation shell at 320 × 640, 768 × 840 and desktop size. Follow each by keyboard, check the first Tab stop in the demo and confirm palette, mood and motion survive navigation and reload.

Run the [five reader tasks](participant.md#phase-26--try-the-revised-previews) alongside implementation. Record the first answer before a hint. Keep evidence from Rina’s 23-hour week separate from the moderator’s nine-hour entry for Rani and the two changes that still add up to 22 hours. A correct answer in one story tells us little about the others.

### What we verified before implementation

We reran the local previews at `d8bc0d20`. Chromium and Firefox each passed 12 homepage sizes, 918 contrast readings, 54 same-position reversals and 12 recovery journeys. Chromium also passed the homepage, chapter and correction checks. The moderator rehearsal covered 18 delivery assignments, 24 table views, 48 delivery journeys, a handover download and 114 axe scans.

The development build passed. The migration inventory found Expression wiring for all 446 public components. Each component still needs its own design review. These checks cover local simulations. Reader understanding, physical touch, assistive technology and the integrated bilingual homepage remain unverified. No release or deployment is part of this review.

To repeat this pass, use the setup in Phase 26.1.

```sh
pnpm --filter blessing-ui build
node design/migration.mjs --remaining
for study in check-layout check-colors check-reversal check-recovery
do
  node "design/home/$study.mjs" || exit 1
  node "design/home/$study.mjs" --firefox || exit 1
done
for study in check check-chapter check-correction check-session
do
  node "design/home/$study.mjs" || exit 1
done
```
