# When feedback changes language

A developer tries a password, checks a shortened API response and compares two revisions. In the Indonesian guides, the first label is familiar but the next answer can arrive in English. The same problem affects someone using a form or reviewing a chapter by keyboard. Keep the answer in the reader’s language even when it comes from a nested control or a screen reader announcement.

## Decisions

- **M27. Password feedback.** Exchange leads because the person needs to hear what changed as they type. Manuscript keeps the rule beside its result. Threshold keeps showing the password a separate, deliberate choice. The thread *Comparison and self-worth* calls for naming the criteria behind the score.
- **M28. Partial JSON.** Manuscript leads because a reader needs to know how much of the response is visible. Exchange reports the omitted count in the same language. Threshold keeps that count distinct from an expandable branch. *Consumer becoming creator* means a translated preview must preserve the actual keys and values.
- **M29. Comparing revisions.** Threshold leads at the fold because the reader decides how much context to reveal. Manuscript keeps the original and revised text intact. Exchange names additions and removals even without color. *Art and love* directs the comparison toward the work.
- **M30. Moving between editions.** Exchange leads because the same action must produce the same result in both languages. Threshold keeps keyboard actions reachable. Manuscript distinguishes the preview from the installed release.

Use the existing label provider. Explicit words win over the pack and partial packs fall back to English. Keep all four Expressions, motion preferences and color choices independent of language. Check the server output and interactive states in both editions, then build the examples against the published package.

## Try the change

Open [PasswordInput in Indonesian](../apps/docs/id/components/password-input.md). Append `!` to the sample. Both the visible level and the meter’s accessible name change from “Cukup” to “Kuat”. Remove the character to return to the previous level. Switching the label pack keeps the entered value.

In [JsonViewer](../apps/docs/id/components/json-viewer.md), collapse and reopen the response. The last row describes two omitted items. End moves to the last available value. In [Diff](../apps/docs/id/components/diff.md), switch to the two columns and reveal 13 unchanged lines. Focus stays in the comparison so the reader can continue by keyboard.

The workspace preview extends `BlessLabelsFull` with messages for these three components. Authors of complete packs will need to supply the new keys when upgrading. Partial packs can still rely on English defaults. The [translation guide](../apps/docs/guide/translating.md#preview) separates these changes from what ships in 0.17.0.

## What changed since M26

On a 320 px touch viewport, the password toggle grew from 24 × 24 to 44 × 44 CSS pixels. The button for unchanged lines grew from 24 to 44 pixels high. Both use a 32 px minimum with a fine pointer. The JSON count now uses muted text at full opacity, up from 40% opacity on a disabled row.

The packed consumer stayed within all four budgets. The table gives gzip bytes.

| Import | M26 JS | M30 JS | M26 CSS | M30 CSS |
| --- | ---: | ---: | ---: | ---: |
| Button | 1,672 | 1,672 | 4,427 | 4,427 |
| Full catalog | 404,896 | 405,561 | 89,778 | 89,842 |

## Verification and limits

The [browser journeys](../e2e/components.mjs) check the server-rendered password meter, typing, keyboard focus, target sizes and translated results in both editions. Chromium, Firefox and WebKit visited 12 routes each. Axe reported no serious or critical violations on those routes in light and dark modes.

On the four Indonesian component pages, Chromium checked all four Expressions at 320, 375, 768 and 1,366 px with reduced motion. Composition also had Expression motion switched off. Across six palettes and three moods the lowest sampled contrast for the toggle, level, omitted count and fold button was 5.2 to 1, with translucent backgrounds composited.

The layout audit flagged “Berdampingan” twice. The usage paragraph repeats the switch label so readers can find it. The existing type scale and the separate borders for the demo and the comparison remain. A 3 px heading shift on the PasswordMeter page did not recur in six hover and input checks after fonts loaded.

These are automated checks and a visual review. Participant comprehension, screen reader speech and physical touch remain untested.
