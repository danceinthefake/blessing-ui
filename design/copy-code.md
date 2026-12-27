# Phase 23 · Taking the example home

A writer takes the last train example from the guide. A developer changes Friday’s handover to Narration in the playground. Both choose **Copy code**. Their browsers refuse clipboard access. What can they do with the code in front of them?

## What to preserve

**Consumer becoming creator** starts when the developer can use the example in their own editor. **Threshold** leads here because the browser may deny permission. **Manuscript** keeps the exact visible text intact. **Exchange** requires a truthful answer about which action finished.

| Expression | Question to ask |
| --- | --- |
| Continuity | Can the developer recover at the same button without losing their place? |
| Composition | Is the action grouped with exactly the text it affects? |
| Dialogue | Can they distinguish selecting text from copying it? |
| Narration | Can they change examples and still trust what the page says happened? |

## Test before deciding

Deny a write on the installation command, the released guide snippet and the development playground snippet. Give the developer a keyboard route to select the complete text without asking again. Switch examples while the browser is answering, then undo the switch. Neither late success nor late failure should describe a new visit to the same text.

## Decision

Keep one control beside each source. The first press asks the browser to copy. If it refuses, the button becomes **Select code** or **Select command**. That press selects just the source, including every line, and leaves the actual copy to the device. The helper explains the last step. The user can select it again without another permission prompt.

The [installation command](http://127.0.0.1:4291/#b), [guide](http://127.0.0.1:4291/#excerpt) and [playground](http://127.0.0.1:4291/#playground) share this behavior. A pending write blocks repeat activation. Editing the text invalidates the answer, even when the developer changes back. The browser still owns any write already in flight.

## Evidence

Before the change both Chromium and Firefox showed “Copy manually” on Friday’s handover after a delayed refusal for the chapter. A second click issued a second write and selected zero characters.

- Run `node design/home/check-copy.mjs` and repeat with `--firefox`. Each browser handled three refusals, four late replies and three axe scans at 320 px. Pointer and keyboard selected exactly the visible source. The native copy event carried that selection in both browsers. Chromium also read back the clipboard. Real mobile selection menus still need a device check.
- `node design/home/learning.mjs` checks the two guide examples and 24 axe scans. `node design/home/playground.mjs` checks 24 palette and Expression combinations. Reviewing the rendered snippet caught an accidental preview-only import during development. The regression now checks that the only import comes from the package.
- At 320 and 1366 px the smaller recovery button measured 86 × 44 px. Blessing UX recorded no state faults. The five-state model had nine transitions and no dead ends. The full-page layout audit flagged the existing artwork and excerpt fades, identical defaults on distinct reference fields and spacing between the playground controls and output. The fades signal more text and each field needs its own default. The artwork and the grouping of the two panels remain visual review items. None of the findings targeted a source control.
