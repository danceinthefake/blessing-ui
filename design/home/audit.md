# Phase 10 · What did Bayu come back to?

Bayu opened the [two corrections](http://127.0.0.1:4291/?lang=id#reconcile) on his phone. The language selector stopped halfway through “Bahasa Indonesia.” The width selector showed “36.” After a reload he was reading English. Before he could judge either layout, he had to set up the comparison again.

The original table tests passed. They checked the hours, explanations and totals inside the panels. The controls above them inherited a width limit from the catalog. A separate check on the whole page caught the problem.

## Judgment

**Keep both B selections.** The new evidence changes how the previews behave. The reasons for the [homepage](README.md) and [multiple corrections](reconcile.md) decisions still hold.

| Choice | Why it stays | What would reopen it |
| --- | --- | --- |
| [B · Story panels](http://127.0.0.1:4291/#b) | The railway and the promise have separate space. Get started leads, and the example lets visitors experience the promise. | Compare [A · Opening credits](http://127.0.0.1:4291/#a) and [C · Live studio](http://127.0.0.1:4291/#c) again if readers miss the purpose or cannot reach the demonstration. |
| [B · Under each shift](http://127.0.0.1:4291/?lang=id#reconcile) | At a 360 px **panel** on a wide screen, Friday’s explanation still takes two lines in B and seven in A. Both totals are 22 hours. The reason stays beside the change. | Revisit A if reviewers catch both corrections just as reliably and its shorter wide layout helps them finish. Both remain visible in the comparison. |

**Manuscript** leads while readers compare hours. **Threshold** separates choosing a view from making a decision. **Exchange** tells Bayu when both reasons have been checked and approval is still pending. The distinction protects Rina’s voice and keeps a review separate from a commitment. It applies to every Expression.

## Where the audit changed the design

### 1. Layout

The correction controls now stack at narrow widths. The catalog search and filter align, and each page owns its controls. Shorter bilingual instructions and room for a third line keep the language selector in place at 360 px. Before the change the toolbar moved 99 px in review and 51 px in submission when switching to Indonesian.

The [new browser check](check-views.mjs) measures the selected text in both languages at three panel limits and six viewport widths, including both sides of the 600 px breakpoint. On a touch device, the shared Excerpt footer now gives its buttons at least 44 px of height. The desktop pointer treatment stays compact.

### 2. Restraint

Keep **Told like a Story** and **For Everyone** on the homepage. Remove repeated labels on catalog tiles when the page already identifies the type. The homepage example uses an outlined action so it no longer competes with **Get started**. Its Button reference shows the same variant.

The Blessing Agent layout collector reported 76 findings across 30 snapshots before the changes and 21 after. These counts include repeated findings at different widths. We reviewed the remaining findings in context.

| Remaining findings | Decision |
| --- | --- |
| 8 visual effects | Keep the contrast treatment over A’s artwork, the diagonal cut in B and the fade that indicates more text in a collapsed Excerpt. Remove the repeated cut from the supporting pages. |
| 4 repeated values | Keep the actual defaults in the Excerpt reference. Two independent props can both default to false. Readers looking up either one need its value. |
| 9 spacing flags | Keep the visible motion stage between each sample’s heading and caption. The collector excludes that animation from its text measurement. In the playground the settings and live result already have separate regions. Keep them close enough to compare. |

### 3. Navigation and recovery

Try [a filtered block search](http://127.0.0.1:4291/?group=Work&q=timesheet#blocks). Open Components, then use Back. One early run restored the Blocks address but left Components on screen. The preview now handles history traversal when the browser changes both the query and the hash.

The URL preserves public view choices, including catalog search text, filters, page, task, selected demo, mood, palette and study controls. A new page drops the previous page’s filters. The [project link](return.md) still copies only allowlisted example settings. The preview never writes review notes, checked reasons, delivery attempts or decisions to the URL. These simulations reset on reload. The catalog search belongs to browser history, so use sample terms.

### 4. Color and motion

Start in [Live studio](http://127.0.0.1:4291/#c), open Playground and choose **Compare card and table layouts**. The dark stage used to follow the visitor into the [layout study](http://127.0.0.1:4291/#surfaces). Daylight text on the leaked background measured **1.07:1**. The controls now inherit Daylight ink on white at **15.83:1**. The other moods use their own surfaces.

The new homepage action outline measured at least 4.16:1 against its fill. The [three block openings](expressions.md) still passed 432 combinations. The smallest sampled Megumi primary label remains close to the threshold at 4.51:1. The Blessing Agent contrast tool also checked the sampled pairs for color vision separation.

Keep the [four optional motion cues](motion.md). Reversing a reading choice during motion preserved the final result and keyboard focus. System reduced motion stopped even explicitly enabled cues. Slow preview survives reload. Reading status and individual sample overrides remain local.

### 5. What still needs a reader

The [12 recorded paths](#reproduce-the-audit) finished without a state fault. The recorder did not recognize every custom tab and filter, so the browser checks also assert the selected values directly. A passing measurement cannot tell us whether Bayu notices both changed shifts. Run the [participant tasks](../REPORT.md#what-to-test-with-people-next) before revisiting the decisions. The [Orca speech evidence](accessibility.md) comes from 9.14. Phase 10 repeated keyboard checks in Chromium.

## Reproduce the audit

Use Node.js 26, pnpm, tar and Chromium. Run these commands from the repository root.

```sh
pnpm --filter @blessing-ui/core test
pnpm --filter blessing-ui build
pnpm lint:package
packages/svelte/node_modules/.bin/svelte-check --tsconfig design/home/tsconfig.json
for study in check discover learning playground journey check-links check-views \
  check-moods check-reference check-chapter check-timesheet check-correction \
  check-languages check-structure check-inheritance check-motion check-contrast \
  check-surfaces check-reconcile check-expressions check-keyboard
do
  node "design/home/$study.mjs" || exit 1
done
```

For the visual review, run `node design/home/serve.mjs`. Use the installed Blessing UX layout collector and audit at 360 and 1280 px with reduced motion. Capture A, B, C, Explore, Components, Blocks, Excerpt, Playground, Project, Motion, Surfaces, Reconcile in Indonesian, Chapter, Timesheet and Correction. Visit C before the other studies to expose inherited styles.

Install the state recorder before opening each page. At 360 px change a choice, wait for the view to settle and reload. Record B, the three catalog pages, Excerpt, Playground, Motion, Surfaces, Reconcile and all three block openings. Include the Button inspector, catalog details and focused reader. Use only sample data and keep raw traces local.
