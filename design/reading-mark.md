# Phase 24 · What survives a reload?

A developer follows a saved link back to Friday, builds the starter and marks the handover as read. The link remembered the settings overnight. Will the app remember that mark too?

The starter README says the mark disappears on reload. The project page and running app used “this session,” which leaves room for another interpretation. The app keeps a boolean in component memory. A reload creates a new component.

## Decision to test

Keep the mark local and reversible. Tell the reader when it clears before they act. The chapter and handover are examples. Reading a note cannot approve a shipment or acknowledge it on someone else’s behalf.

**Belonging and voice** leaves the decision with the reader. **Possibility and commitment** keeps the change easy to undo. **Exchange** leads with the current reading status, **Threshold** explains what reloading will clear and **Manuscript** carries the original passage and settings into the next visit.

Complete the journey in all four Expressions. Check Continuity for focus through a reversal, Composition for the grouping of status and action, Dialogue for an answer to each press and Narration for a clear return to the beginning. The passage owns the selected Expression. The surrounding reading list keeps the application default.

## Rehearsal

Build a fresh archive for each case. Compare the installed source with the clipboard, read the ending, use the keyboard to mark and undo, mark again and reload. Check both the marked and initial views at narrow and wide widths. The starting expansion and the local reading mark should reset independently.

## Result

Keep the explanation **Reloading clears the mark** beside the status and associate it with the action. On the [project page](http://127.0.0.1:4291/#project) the instructions now say the same thing. The small app needs no storage or account.

The first touch run passed while the desktop button was only 36 px tall. The desktop review also showed two filled actions and lines reaching 77 characters in Friday’s handover. A large outlined action keeps reading primary and gives undo a 44 px target. A 40rem maximum page width shortens those lines. On the revised Narration example, Blessing UX found no layout or recorded state faults at 320 and 1366 px. The smaller undo button measured 155 × 44 px. The two-state model covered marking, undo and reload from either state.

After building the local package, run `node design/home/journey.mjs`. Each row follows a separate download, install, production build and browser visit.

| Passage | Expression | Appearance | Starting view | Reader |
| --- | --- | --- | --- | --- |
| Friday handover | Narration | Night, Izumi | Expanded, 7rem | Available |
| The last train | Composition | Golden Hour, Megumi | Collapsed, 9rem | Inline only |
| The last train | Continuity | Daylight, Megumi | Collapsed, 9rem | Available |
| Friday handover | Dialogue | Night, Utaha | Expanded, 11rem | Inline only |

The checks compare each installed excerpt byte for byte with the clipboard. They exercise recovery after a failed download, closing the reader with Escape where available, keyboard focus during undo, touch activation, desktop button sizes and the initial state after reload. The 36 axe scans cover the project summary, the marked app and the reloaded app at 320, 820 and 1280 px. The installed tests use Chromium. The [moderator task](participant.md#the-return-to-friday) still needs a person to predict the outcome before reloading.
