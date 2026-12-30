# Carry the chapter through the documentation

A developer starts with one Button. They want to change the color, try a whole screen, and understand why the main action stays ink until pressed. Another developer arrives from a search for Timesheet and needs the source. Each should be able to start in the middle.

## Decisions before implementation

| Moment | Lead and reason | Supporting decisions |
| --- | --- | --- |
| 10 · Read a page | Manuscript keeps the example and its source readable at phone width. | Threshold gives every section the same compact menu. Exchange confirms copying or selects the text for manual copying. |
| 11 · Learn a technique | Threshold offers a first action and names what to look for. | Manuscript carries the chapter into the explanation. Exchange connects each action to an observable result. |
| 12 · Adapt a screen | Exchange keeps preview, selected file and copy result in agreement. | Threshold separates trying the screen from adding it to a project. Manuscript holds the same task across widths and keeps the code beside it. |
| 13 · Explain a decision | Manuscript follows an editor's reply from the six threads into a concrete design rule. | Threshold lets readers enter by question. Exchange distinguishes saving the draft from sending the reply. |
| 14 · Use the release | Threshold names the version a reader needs before they copy. | Manuscript keeps commands and examples together. Exchange checks the files against the published package. |
| 15 · Verify both journeys | Exchange checks outcomes after navigation, resizing, changing preferences and a failed copy. | Manuscript checks the same content at each width. Threshold checks keyboard entry, focus and recovery. |

**Art and love** keeps a writer's chapter recognizable. **Archetype and authenticity** gives a worker a separate task with its own outcome. **Possibility and commitment** distinguishes exploring from installing. **Consumer becoming creator** makes the source reachable from the preview. **Belonging and voice** preserves the reader's language wherever the guide exists. **Comparison and self-worth** lets readers try four Expressions without ranking their choices.

Keep the existing URLs, headings used as link targets, installation controls, chapter progress and application → section → component inheritance. A change in presentation must leave the work intact. Keep raw measurements and research recordings outside the public tree.

## What changed for the reader

The Guide opens with a Button that marks a chapter as read. A reader can follow the same groups from the index or the compact menu. On a phone, a table keeps its column labels beside each value and the source wraps within the article.

In Blocks, a search for “approval flow” leads to Timesheet. Reloading keeps the search. A reader can inspect the screen at phone width, select a file and copy it. If the request fails, the previous file stays visible and the selection returns to its name. If the clipboard is unavailable, the source is selected for manual copying.

Design starts with a saved draft and a failed reply. The example distinguishes the work the writer keeps from the message they can retry. It leads into the six threads and the rules for applying them.

## How we checked the journeys

We compared the production build with `811e12d7` using the installed Blessing UX 0.2.0 layout and state checks. We started recording before navigation and measured after the fonts loaded. At a 320 × 640 viewport the Install link ended 366 px from the top, down from 581 px. On the Indonesian Palettes page the table and expanded code sample previously exceeded their containers by 669 and 685 px. Both now fit.

The paired checks exposed a caption touching the rotated logo and too little room between adjacent samples. We increased both gaps. We kept matching color values under different token names because readers need to see which properties share a value. The repeated taglines show the lockups in use. The failed reply is example copy.

The [browser journey](../e2e/sections.mjs) passed in Chromium, Firefox and WebKit. It checks keyboard navigation, touch targets, search restoration, source recovery and preview widths. In Chromium all 93 reading pages fit at 320, 360, 768, 959, 1024 and 1366 px, including expanded examples. The Guide's first paragraph kept the same height during a delayed font load at 768 px.

The [accessibility sweep](../e2e/axe.mjs) found no serious or critical violations across 587 pages in light and dark modes. It checks the instructions and live frames separately. The [reduced motion check](../e2e/motion.mjs) passed on 442 component pages. Browser automation leaves physical touch, assistive technology and reader comprehension for participant sessions.

All 148 source files across the 48 blocks matched the published `blessing-ui@0.17.0` files. The [packed consumer](../e2e/consumer-svelte/check.mjs) measured 1,672 B JS and 4,427 B CSS for Button, and 404,898 B JS and 89,778 B CSS for the full catalog, all gzipped. The four existing limits held.
