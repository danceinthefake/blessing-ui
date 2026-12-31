# Finding the next page

A developer copying the install command wants to look up `BlessPasswordInput`. On a slow connection the first keystrokes arrive before the index. If the download fails, they should be able to try again with the same words or return to the command.

## Decisions

- **M31. Open and recover.** Exchange leads because the reader needs an answer while the index loads and after a failure. Manuscript keeps their words in place. Threshold offers retry and a visible exit. *Belonging and voice* keeps queries local to the page, including when a request fails.
- **M32. Choose a destination.** Manuscript leads because a component name can also appear in dozens of examples. Show the matching page first and identify its section. Threshold gives a new reader a short list of starting points. Exchange explains an empty list and how to change it. *Consumer becoming creator* connects a name copied from code to its guide in the reader’s language.
- **M33. Follow the selection.** Threshold leads because the reader must know where Enter will take them. Manuscript keeps the selected title in view. Exchange announces the active choice and returns focus on dismissal. *Possibility and commitment* separates moving through results from opening a page.
- **M34. Return to the task.** Exchange leads because the same keystrokes must reach the same guide in either edition. Threshold keeps the catalog shortcut and the command example available. Manuscript preserves the reading position and the original example through a round trip.

Search belongs to the shared navigation. Keep the reader’s palette, mood, Expression and motion choices. The field and results appear without a transition. An interruption should never delay typing or dismissal.

## Try the journey

On the [install guide](../apps/docs/guide/install.md), focus Copy and press Ctrl+K or ⌘K. Type `BlessPasswordInput`, then press Escape to return to Copy. Reopen search and press Enter to visit the guide. In [Bahasa Indonesia](../apps/docs/id/guide/install.md), try `Tinjauan produser` to find the approval example by its text.

The first request fetches the current edition’s index. A failed download, invalid response or 30-second timeout offers a retry. The query stays in memory. Clearing it brings back four starting points. A longer list shows six destinations at a time with the range and total. The catalog keeps its own `/` filter shortcut and the Command example keeps its keyboard shortcut.

## What changed since M30

The same Chromium checks ran on the English and Indonesian install guides at 320 × 640 and 1366 × 850. The first check held the index response back for 300 ms. The other checks used the query `button` and began at the copy control.

| Check | M30 | M34 |
| --- | --- | --- |
| Field focused before the response | 0 of 4 | 4 of 4 |
| Last result visible after Arrow Up | 0 of 4 | 4 of 4 |
| Copy regains focus after Escape | 0 of 4 | 4 of 4 |
| Result height | 36 px | 44 px |
| Shared behavior script, gzip bytes | 5,391 | 6,788 |
| Shared stylesheet, gzip bytes | 122,066 | 122,747 |

Both search indexes were byte-identical to M30. The shipping library and its import budgets are unchanged. A local trace of opening search and typing recorded a longest interaction of 24 ms before and 40 ms after. A single trace cannot establish a performance trend. Both traces had a resource waterfall depth of seven.

[Search regression checks](../e2e/search.mjs) covered a delayed failure, dismissal, retry, matching, pagination, keyboard selection, touch and navigation in Chromium, Firefox and WebKit. The short viewport check used 320 × 320. The open search passed the Chromium axe check. All 30 measured foreground and background pairs passed AA across the six palettes and three moods. The four Expressions retained their settings with motion off and reduced motion enabled.

The final paired audit found no new layout or interaction findings. Four existing findings concern line height and repeated text in the underlying install guide. An earlier run under load also flagged movement in the header and guide. In the timed replay, all recorded shifts preceded opening search. These are automated checks with emulated viewports. Participant, physical keyboard and screen reader sessions remain separate.
