# Taking code from the docs

A developer chooses a package manager and presses Copy. Their browser refuses. They still need the command in their terminal, and a second permission prompt gives them no way forward.

## Decisions

Carry the [approved copy interaction](copy-code.md) into the English and Indonesian docs. *Consumer becoming creator* means the developer can take the entire example into their own project, even when the browser denies access.

- **M35. Recover at the same control.** Threshold leads because the reader needs a way past a refusal. Manuscript keeps the action beside its source and gives instructions their own line. Exchange distinguishes copying from selecting. The reader decides when to change their selection.
- **M36. Switch examples.** Exchange leads because a reply belongs to the version the reader acted on. Manuscript preserves the newly displayed command or code. Threshold lets the reader continue without waiting for an old prompt.
- **M37. Take a file or a block.** Manuscript leads because a single file and the complete example have different contents. Threshold offers a keyboard route for both. Exchange names the scope and keeps a failed download distinct from a refused write.
- **M38. Verify the journey.** Exchange leads because the reported outcome must match the browser action. Manuscript calls for checking every character. Threshold calls for testing narrow screens, keyboard and touch in both editions.

These controls belong to the documentation around the example. Keep feedback immediate and still across Expressions. Leave motion, mood and palette choices to the reader.

## Try the handoff

On the install guide, deny clipboard access and press **Copy**. The same control becomes **Select command**. Choose it, then use the device’s Copy action. **Pilih perintah** does the same in the Indonesian edition. Try again after changing package managers. The old prompt can no longer update the guide, although the browser still owns any write already in progress.

In the Button example, change the variant while the browser is answering, then undo the change. Neither success nor failure from the first version should appear. On Timesheet, compare a single file with all files. Manual selection opens a read-only field containing the same text that the browser was asked to copy. A file change or closing the source panel clears it.

Switching files during a download reuses the request. Only the latest choice can update the panel. A failed download or a 30-second timeout leaves the last good file visible and allows another attempt.

## What changed since M34

The same Chromium checks ran in both languages at 320 × 640 and 1366 × 850. Each delayed refusal followed a switch from pnpm to npm and back.

| Check | M34 | M38 |
| --- | ---: | ---: |
| Clipboard requests for two presses while pending | 2 | 1 |
| Additional requests to reselect after refusal | 1 | 0 |
| Late refusals that changed the returned command | 4 of 4 | 0 of 4 |
| Shared behavior script, gzip bytes | 6,788 | 7,779 |
| Navigation and guide stylesheet, gzip bytes | 2,164 | 2,213 |

At 320 px the old Indonesian label split across lines. The recovery controls now measure 107 × 44 px in Indonesian and 134 × 44 px in English. The main stylesheet stayed at 122,747 gzip bytes. The library, its import budgets and the published examples are unchanged.

The [automated copy checks](../e2e/copy.mjs) passed in Chromium, Firefox and WebKit. They exercise keyboard and touch, compare the native copy event’s selection with the displayed source, check complete file contents and simulate late success, refusal and a download timeout. A separate Chromium preview denied clipboard writes through Permissions Policy.

All four Expressions retained their settings with motion off and reduced motion requested. Checks covered five viewport sizes, all six palettes and three moods. The lowest of nine distinct text contrast ratios was 6.74:1. Axe reported no violations in the 16 recovery states checked. Ten pages and frames across two themes had no serious or critical violations.

The paired Blessing UX audit found no new layout or interaction issues. Earlier findings for repeated text and list line height remain, along with a 6 px navigation spacing flag outside the copy controls. The five-state model had 12 transitions and no dead ends. Physical selection menus, assistive technology and participant sessions still need separate testing.
