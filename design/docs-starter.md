# From a passage to a reading list

A developer opens Friday’s handover in Narration, expands it and starts a download. Before the file arrives they switch to Izumi for the night shift. Which version will open in their editor?

## What travels with the passage

The [download study](project-download.md) and [reading mark study](reading-mark.md) guide the next step after [returning to a passage](docs-excerpt.md). A link lets a colleague read in their own colors. The project captures the appearance the developer reviewed. Changing it during preparation stops that attempt.

- **M43. Take the example home.** Manuscript leads because the code in the editor must match **Show code**. Threshold keeps the ZIP tools and templates behind a deliberate request. Exchange gives the developer a working app where they can check the result.
- **M44. Review the choice.** Threshold leads because trying a setting and requesting a file have different consequences. Manuscript puts the opening lines and seven settings together under **Customize**. Exchange offers **Edit settings** and returns focus to the first field.
- **M45. Recover from an interruption.** Exchange leads because a late reply can mislead the reader. Threshold requires a fresh action after an edit, cancellation or failure. Manuscript keeps the revised passage in view. Once the browser accepts a request, the page can only suggest checking downloads.
- **M46. Verify the round trip.** Exchange leads because the reader needs to see what changed after marking the passage or reloading. Threshold makes the mark reversible and explains its lifetime beside the action. Manuscript restores the original starting view.

The [six threads](README.md#from-six-threads-to-one-design-language) shape the handoff. *Art and love* preserves Maya’s ending. *Archetype and authenticity* keeps reading a shift note separate from approving a shipment. *Possibility and commitment* requires a fresh download after an edit. *Consumer becoming creator* puts editable files in the reader’s hands. *Belonging and voice* carries the chosen language into the app and its README. *Comparison and self-worth* lets readers try each Expression without ranking them.

## Try it

In the Excerpt guide, choose **Customize → Build a Svelte app** or **Sesuaikan → Buat aplikasi Svelte**. With a slow connection, change a setting while the project is being prepared. Check the new summary, download again and extract `reading-list.zip`. With Node.js 26 and pnpm installed, run `pnpm install` then `pnpm dev` in the extracted folder.

The browser requests a static template for the language and creates the archive locally. The docs build takes the published package version from the release used to check the examples. The project needs no workspace package or local tarball.

- `index.html` records language, palette, resolved mood and calm motion when selected.
- `Reading.svelte` provides the inherited Expression and motion from `presentation.json`. Explicit choices remain in `Excerpt.svelte`. System reduced motion takes precedence. The reading list around the passage keeps the application default.
- `App.svelte` holds the mark in memory. Read to the end, mark the passage, undo, mark again and reload. The mark clears and the initial expansion returns.

## Evidence

Paired Chromium visits compared main at `0b6d51c9` with M46. The first example stayed 344 px tall at 320 × 640 and 356 px at 1366 × 850. The weight comparison sums individually gzipped HTML, scripts and styles on fresh desktop visits, excluding fonts and media.

| Guide | M42 bytes | M46 bytes |
| --- | ---: | ---: |
| English | 199,524 | 202,125 |
| Bahasa Indonesia | 199,761 | 202,374 |

The ZIP module adds about 5 kB gzipped on demand. Library import budgets passed unchanged. The [browser checks](../e2e/starter.mjs) exercised both languages in Chromium, Firefox and WebKit. They held replies across edits and undo, cancellation, leaving the review, a palette change and a simulated page departure. Only the explicit retry after a failed response produced a file.

Four separate downloads installed and built outside the workspace with published `blessing-ui@0.17.0`. Each extracted `Excerpt.svelte` matched the guide byte for byte.

| Passage | Expression | Palette and mood | Starting view | Focused reader |
| --- | --- | --- | --- | --- |
| The last train | Continuity | Megumi, Daylight | Collapsed, 8rem | On |
| Serah terima Jumat | Narration | Izumi, Night | Expanded, 7rem | On |
| Kereta terakhir | Composition | Eriri, Golden hour | Collapsed, 9rem | Off |
| Friday handover | Dialogue | Utaha, Night | Expanded, 11rem | Off |

The running apps retained keyboard focus through undo. Mark and undo targets reached 44 px with pointer and simulated touch. At 320, 820 and 1366 px, axe found no violations in the initial or marked views. The checks also covered independent animation settings and system reduced motion.

Blessing UX 0.2.0 found no new layout or state issues in paired expand and show-code runs. Both islands passed token checks. The existing “Mode baca” label occurs once per passage. The example border separates live content from the docs, and the fade signals hidden text. The new review actions reached 48 px. Across four Expressions, six palettes and three moods, sampled text contrast in the expanded example reached at least 4.51:1 with translucent backgrounds composited.

These are automated observations. Physical devices, screen readers and participant testing remain open. Ask which settings readers expect in their file and what they expect to survive reload. Keep any session evidence private.

## When preparation ends under a held press

A developer presses Space while the ZIP is still being prepared. The connection fails before they lift their finger. Should the browser immediately try again?

- **M47. Wait for a new decision.** Threshold leads because releasing an unavailable button must leave the failure intact. Manuscript keeps the reviewed settings visible. Exchange reports the failure until a fresh action. The docs reuse the [press guard](held-press.md) from the [download study](stop-download.md).
- **M48. Keep the reader’s place.** Exchange leads because Cancel can disappear while the keyboard is on it. Focus returns to Download in that case. Moving on to Edit settings leaves focus there. Threshold gives cancellation its own confirmation. Manuscript keeps the passage and settings together for another attempt.

*Possibility and commitment* applies to a retry as much as the first download. *Belonging and voice* gives the same control to someone using a keyboard or a pointer in either language. The review controls stay still across all four Expressions. The passage keeps its own motion choice.

### M49–M50 · Rehearse interruption and compare

On the Excerpt page, start a download on a slow connection. Tab to Cancel and let the request finish. Repeat with focus on Edit settings. Finally hold Space or the mouse button on Download while a request fails. Release, read the error, then try again.

Paired Chromium runs on the English and Indonesian pages at 320 and 1366 px compared the merged M46 build with this change.

| Observation | Before | After |
| --- | ---: | ---: |
| Unexpected retries after releasing Space or the mouse button | 8 of 8 | 0 of 8 |
| Focus returned to Download when Cancel disappeared on failure | 0 of 4 | 4 of 4 |
| Smallest review action height | 48 px | 48 px |
| Initial English HTML, CSS and JS, gzip bytes | 202,125 | 202,286 |
| Initial Indonesian HTML, CSS and JS, gzip bytes | 202,374 | 202,535 |

The [starter checks](../e2e/starter.mjs) passed in Chromium, Firefox and WebKit. They cover successful handoff, focus moved to Edit settings, cancellation, held presses across a failed response and explicit retry. Blessing UX 0.2.0 found no new layout or state issues. Field names repeat in the editable form and the review so each value has context. The passage border and fade still mark the example and hidden text. Axe found no serious or critical violations on either page in light or dark mode. Sampled contrast across Expressions, palettes and moods reached at least 4.51:1.

These runs simulated network delays and input. Screen reader announcements, physical devices and participant understanding still need human review.

## The second tap in production

The reader marks a chapter, remembers a line and taps the same spot to undo. In the Button guide the shorter label could shrink away from their finger. In the downloaded reading list the longer label could move the whole action to another row. The [second tap study](revalidation.md#phase-263--the-second-tap) anticipated both problems.

- **M51. Keep Undo within reach.** Threshold leads because a decision should be as easy to reverse as it was to make. The live Button and copied source reserve room for both labels at each size. Manuscript keeps the chapter and status together. Exchange changes the label as soon as the mark changes.
- **M52. Carry the behavior into the app.** Manuscript leads at the line break. Reserve room for the longer action before deciding whether it fits next to the status. Threshold keeps the target in place. Exchange still explains that reloading clears the mark.
- **M53–M54. Check the return path.** Exchange leads because a second tap should restore the original status. Threshold tests the same coordinates twice. Manuscript keeps the reason for the check beside the measured widths.

*Possibility and commitment* makes reversal part of the first action. *Belonging and voice* gives Indonesian labels enough space without shortening them. Continuity keeps the target in place, Composition groups status with action, Dialogue answers each tap and Narration lets the reader return to the passage. The same layout works with motion disabled.

### Proof at the same coordinates

On the Button page, tap near the right edge of **Mark as read** or **Tandai sudah dibaca**. Tap there again without looking for Undo. Repeat in the [extracted app](../e2e/README.md#downloaded-reading-list).

| Chromium check | Before | After |
| --- | ---: | ---: |
| Button guide, successful second tap at 85% of the initial width, two languages at 320 and 1366 px | 0 of 4 | 4 of 4 |
| Button guide, width changes across three sizes and 28 viewports in both languages | 168 of 168 | 0 of 168 |
| English starter, widths where the action changed rows | 355–371 px | None |
| Indonesian starter, widths where the action changed rows | 521 px | None |

For the row check, the English chapter and Indonesian handover ran at every whole-pixel width of the main container from 320 through 640 px, including its padding. Chromium, Firefox and WebKit agreed. At seven viewport widths the fixed-coordinate test also passed in four newly extracted builds using the published `blessing-ui@0.17.0`, one per Expression. All four retained keyboard undo, independent motion and reduced motion. Reload cleared the local mark.

At 320 and 1366 px the install, Button and Expressions guides passed the same tap check in both languages in all three engines. The paired Chromium runs kept 44 px touch heights. Compared with `a506cdaa`, initial HTML, CSS and JS grew by 93 gzip bytes in English and 89 in Indonesian for Button, 83 and 84 for Install, and zero for Expressions.

Axe found no serious or critical violations on those six routes in light and dark modes. Blessing UX 0.2.0 found no new issues. The English desktop recording still flagged a 0.05 layout shift on initial load. The fixed-coordinate checks start after fonts load. They do not measure how people aim on physical devices or how a screen reader announces two quick changes.
