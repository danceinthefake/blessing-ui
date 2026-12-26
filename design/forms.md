# Phase 13.2 · Correct a value

Rani worked nine hours on June 16. Her timesheet says 25. You type nine, check the shift and preview the correction. Then an accidental keystroke changes nine to eight. Should the form still say you checked those hours?

Open [Correction in the studio](pilot/README.md#correct-a-time-sheet). The story ends at a private preview. [Deputy](https://help.deputy.com/hc/en-au/articles/4621429707919-Can-I-check-or-change-my-own-timesheets-in-Deputy) keeps the explanation with the shift edit. [Square](https://squareup.com/help/us/en/article/8392-edit-employee-timecards) separates a requested edit from the manager’s decision. Here the person can compare the change and check the intended audience before anyone else sees it.

## Decide what must survive

| Question and thread | Lead and reason | How the other principles help |
| --- | --- | --- |
| What did I change? Consumer becoming creator | Manuscript keeps the recorded hours, the editable value, the reason and the optional note in context. | Threshold lets the author try a correction. Exchange gives the accepted range in the language of the form. |
| Which hours did I check? Possibility and commitment | Threshold ties the check to the hours. Editing them requires another check. | Manuscript keeps the rest of the work. Exchange explains what is missing when the author tries to preview. |
| Who would see my note? Belonging and voice | Threshold separates choosing a recipient from including a note. | Manuscript puts the switch beside the note. Exchange names the intended recipient and shows exactly what the author included. |
| Where can I resume? Comparison and self-worth | Exchange leads on failure. The first invalid control should have its message when it receives focus. | Manuscript preserves the edit and selection through an Expression change. Threshold keeps an invalid edit out of the preview. |

## Expected behavior

Keep the [nine controls](migration.md#batch-2--correct-the-entry) in two groups. First correct the hours, choose a reason and check the shift. Then choose a recipient, write a note and decide whether to include it. Each edit retires the old preview. Only an edit to the hours invalidates the check. A change of appearance affects neither.

Continuity follows the writing line. Composition frames each answer once. Dialogue pairs a short prompt with a tinted reply. Narration keeps the form at a reading width with the reading face. The same error, focus and privacy rules apply in all four.

## What changed

The first version still showed a check beside eight. In the [correction example](pilot/Correction.svelte), editing the hours now clears that check immediately. The reason, recipient, note and inclusion choice survive. If you try to preview eight, focus returns to the unchecked box. Restoring nine also requires a fresh check. The example owns that rule because only it knows what the check means.

The [shared form](../packages/svelte/src/components/BlessForm.svelte) used to focus the first invalid control before the page had attached the specific error. It now waits for Svelte to render the validation message. The hours field can tell you both what Rani worked and what range to enter on the first focus. On success, the example moves focus to the private preview. Shift+Tab takes you back to **Preview correction**. Nothing is sent.

The [Expression styles](../packages/core/src/styles/form-expressions.css) give the focused control one motion cue. A field or form around it can no longer replay the cue when the control opts out. Composition aligns captions with each framed answer. Dialogue uses the prompt color and reply tint to mark turns. Removing the repeated pink bars leaves the error and focus outline easier to pick out.

## What we observed

Run `node design/pilot/forms.mjs` from the repository root. The Chromium exercise covers the interruption as well as the successful preview.

| Moment | Observed result |
| --- | --- |
| Try to preview the original 25 | At the focus event the hours field already described the recorded hours, actual hours and range. Empty input, 0, 9.5 and 25 all blocked preview. |
| Change Expression while correcting a value | The invalid value, label, error, focus and text selection survived a programmatic change. Each Expression supplied one cue. Reduced motion and the local off setting suppressed it. |
| Preview nine, then edit the hours | All four Expressions cleared the check and hid the old preview. The note and recipient survived. Editing just the note left the check in place. |
| Choose the payroll team and write a note | The first preview named the team and kept the note private. Turning inclusion on showed the note in the next preview. A blank note showed “No note added.” |
| Read a 180-character unbroken note | All 24 cases passed the overflow and axe checks at 260, 460 and 1280 px across four Expressions, English in light mode and Indonesian in dark mode. |

The blessing-agent UX checks covered layout, interaction states, color, motion and restraint. Eleven layout captures and the recorded state sequence passed. The token audit passed for the eight changed stylesheets. Some clickable labels started at 20 px tall. All eight form targets now measure at least 32 px on each axis with a pointer and 44 px with emulated touch in each Expression.

The contrast check sampled 15 pairs on the invalid form in each of 72 combinations of Expression, palette and mood. All 69 distinct rendered pairs cleared the applicable threshold. The original keyboard outline was transparent. The invalid edge in dark Dialogue measured 2.74:1. Both defects escaped the initial axe scan.

| Sample | Lowest contrast after changes | Threshold |
| --- | ---: | ---: |
| Text on the primary action, Megumi | 4.51:1 | 4.5:1 |
| Error text | 5.29:1 | 4.5:1 |
| Hours focus outline | 5.28:1 | 3:1 |
| Invalid edge, Dialogue in Golden Hour | 4.72:1 | 3:1 |
| Selected radio dot, Megumi in Golden Hour | 3.72:1 | 3:1 |

**Judgment.** Keep the two groups and the check tied to the hours. The person can correct a slip without retyping a note or choosing the recipient again. Keep the shared focus fix for any form that supplies its own validation message. The Megumi action has little room for a lighter label background.

Before closing the human review, ask someone which hours they checked after the accidental edit and who can read the note. Verify the first error and preview with a screen reader. These checks cover Chromium and emulated touch. Other engines, physical devices and spoken output remain untested in this batch.

[Phase 13.3](handoff.md) follows a different private draft. Which words will the editor receive?
