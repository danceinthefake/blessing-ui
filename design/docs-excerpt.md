# Returning to a passage

A developer expands Friday’s handover, finds out who will call the courier and copies the example. The first time they run it, the answer is hidden again. The old example always started with `open = false`.

## What should follow the reader

The [playground](home/playground.md) and [return study](home/return.md) inform both editions of the Excerpt guide. Keep the chapter and the shift note in place. A first visit still starts with two short previews. A developer who has already made a choice can take that version away.

- **M39. Try a setting.** Threshold leads because the first choice is how to read. Keep **Customize** beside **Show code** until someone needs the settings. Manuscript keeps the passage visible. Exchange explains when a change only affects a collapsed preview or removes the separate reader.
- **M40. Take the code.** Manuscript leads because the source has to reproduce the passage and its initial expansion. Threshold separates editing from copying. Exchange retires feedback for an earlier version, even if the reader undoes the change.
- **M41. Return after a break.** Manuscript leads because a bookmark needs to bring back the right passage. Threshold keeps small edits out of the Back button’s history. Exchange offers **Select link** when the browser refuses to copy.
- **M42. Check both outcomes.** Exchange leads because the label, binding and copied result must agree. Manuscript keeps the original text and translations together. Threshold gives keyboard and touch users a way back to the passage.

The [six threads](README.md#from-six-threads-to-one-design-language) guide the details. *Consumer becoming creator* means taking runnable code into another app. *Art and love* keeps the writer’s ending intact. *Archetype and authenticity* gives a shift team a different reason to finish reading. *Possibility and commitment* lets someone try a setting before copying it. *Belonging and voice* protects language and motion preferences. *Comparison and self-worth* lets people compare four readings of the same words without ranking them.

## Try the handover

Open the reader directly and close it. The note stays short. Expand it in place, choose **Customize**, select Narration and turn Expression motion off. Choose 7rem. Collapse the note to see the shorter preview, then expand it again. **Show code** now starts with `$state(true)`. **Copy link** reopens that version. In Bahasa Indonesia, use **Sesuaikan**, **Lihat kode** and **Salin tautan**.

The link restores one passage. The other keeps its own changes until reload. Reset restores the guide’s original 8rem height, the focused reader and inherited settings. It leaves expansion alone. A dialog never reopens on its own.

Keep Expression and motion independent along the application, section and component chain. The snippet includes explicit component choices. A shared link also carries valid section overrides. Unlike the experiment, it leaves palette and mood with the recipient so a colleague can read in their own colors. A fresh visit uses Megumi, Daylight and Continuity. Device reduced motion takes precedence.

## Evidence

Paired Chromium visits compared M38 at `451e1a8a` with this build. Both editions used 320 × 640 with simulated touch and 1366 × 850 with a pointer. The first example stayed 344 px tall on the phone and 356 px on desktop.

| Check | M38 | M42 |
| --- | ---: | ---: |
| Expanded chapter matched the snippet’s starting state | 0 of 4 | 4 of 4 |
| English desktop guide, gzip bytes | 196,614 | 199,524 |
| Indonesian desktop guide, gzip bytes | 197,045 | 199,761 |

Page weight sums individually gzipped HTML, scripts and styles on a fresh visit. It excludes fonts and media. The library import budgets passed unchanged. Sixteen customized snippets type-checked against the published blessing-ui 0.17.0 package. A separate check round-tripped 960 combinations of settings and URL modes.

The [browser checks](../e2e/excerpt.mjs) passed in Chromium, Firefox and WebKit. They cover both languages, keyboard and touch, the four animation names, reduced motion, late clipboard replies, manual selection, shared links and reset. Chromium also copied real links in both languages. A comparison of the translated controls caught an English fallback in the first build. The test now checks the Indonesian button names.

The new controls met 44 px touch targets across five viewport sizes from 320 × 320 to 1366 × 850. Across four Expressions, six palettes and three moods the lowest measured text contrast was 4.515:1. Select borders reached at least 3.78:1. Axe reported no violations in the eight expanded recovery states and no serious or critical violations in the two guides across two themes.

Blessing UX 0.2.0 found no new layout or state issues when replaying the same expand and show-code actions. With settings open it flagged repeated reader labels. Each passage needs its own labeled control. The preview fade still marks hidden text. Additional runs recorded intermittent header shifts up to 0.017, including a 0.014 score on an English reload.

These are automated observations. Participant sessions, physical devices and assistive technology still need separate checks. Ask readers which passage they expect to return and whether they expect a colleague’s colors to change. Keep responses private.
