# Phase 26.1 · Where does the next step land?

**Keep both B choices.** [Story panels](http://127.0.0.1:4291/#b) still gives the railway and the promise room of their own. Shorten the opening when they stack. Keep [Under each shift](http://127.0.0.1:4291/?lang=id#reconcile) at every width. Each reason still belongs beside the hours it explains. The [other layouts](README.md#decisions-and-alternatives) remain available for comparison.

## The train arrived before the invitation

On a 768 × 840 tablet, the railway filled 384 pixels. A reader could see **Told like a Story** and **For Everyone**. The first invitation to do something started 81 pixels below the screen. The layout audit found no overlap. Everything had enough room, including the illustration.

**Threshold leads here.** The thread *Consumer becoming creator* asks when a visitor can try the library. Keep the train in frame, cap the stacked scene at 232 px and tighten the space around the title. All three alternatives share the shorter invitation, “Show people what changed and what they can do next.” Only B changes its framing.

In Chromium, the bottom edge of **Get started** moved up far enough to leave both actions fully visible in each of these viewports.

| Viewport in CSS pixels | Before, measured from the top | After |
| --- | ---: | ---: |
| 320 × 640 | 755 px | 632 px |
| 360 × 720 | 775 px | 660 px |
| 768 × 840 | 975 px | 739 px |
| 1366 × 840 | 638 px | 614 px |

## The jump skipped the example

In the [playground](http://127.0.0.1:4291/#playground), choose Narration on a phone and press **Jump to preview**. The browser used to center the entire result, including its source code. At 320 × 640 the Chapter and Shift handover choices landed 512 px above the screen. Keyboard focus had reached the right section.

**Exchange leads here.** Someone who changes an Expression needs to see what it did to the passage. The jump now places the choices about 28 px from the top in Chromium and Firefox. **Back to settings** returns to Appearance. The homepage uses the same behavior because Firefox could leave the demo settings partly below the screen after **Try a component**.

The [earlier spacing warning](copy-code.md#evidence) was partly a measurement problem. The collector counted the painted palette dots as empty space. Painting each dot on its button keeps the 28 px color sample and 44 px target. We also put the animation switch beside the Expression choices, grouped both comparison links after the settings and left 40 px between settings and result.

## When repetition matters

**Manuscript leads here.** Bayu sees 22 hours twice. Wednesday lost an hour and Friday gained one. Removing either total would hide the fact that the week stayed level. In a 360 px Indonesian panel, the two reasons still take two lines each under their shifts. Keep both totals, each day once and each reason with its shift.

In the [Excerpt reference](http://127.0.0.1:4291/#excerpt), two settings default to `false`. One starts the passage collapsed. The other lets the component decide when to show controls. Keep both values and explain their different effects. The two previously unspecified defaults now say what will be absent.

## What we checked

The [Phase 25 report](validation-report.md) left the artwork and playground spacing open. We revisited those decisions with Blessing Agent UX 0.3.0 and added a browser check for the part a layout snapshot missed.

- **Layout.** Compare Chromium captures of Story panels, playground, Excerpt, the project and Indonesian corrections at 320, 360, 768 and 1366 px wide, each 840 px tall. The 12 initial findings covered four spacing warnings and eight repeated reference values. All 20 revised layouts passed. Both changed stylesheets passed the token check.
- **Judgment.** The 24 remaining review prompts repeat across widths. Keep the labels identifying the framework, live example, shift owner and week, component export and guide steps. Keep the diagonal edge framing the train and the fade signaling that more of the passage is available.
- **Changes and reloads.** At 360 and 1366 px, switch the homepage to Timesheet and Dialogue, try a 7rem Narration handover in the playground, and change Indonesian corrections to English and check both reasons in B. The six journeys and their reloads produced no recorded state faults. Separate keyboard checks covered 16 journeys and 32 dialog round trips.
- **Navigation.** Chromium and Firefox each checked both homepage actions and the demo at 12 sizes, including both sides of the 800 and 920 px breakpoints. At the nine stacked playground sizes, the check follows both jumps and the next Tab stop.

### Repeat the checks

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

**Next · Phase 26.2.** Recheck color and contrast across the palettes and moods. These browser checks leave the [participant questions](REPORT.md#what-to-test-with-people-next) open. Watch where a developer goes first and ask the person playing Bayu to explain the unchanged total before offering a hint.
