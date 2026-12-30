# Library readiness

A writer selects “last” in a draft and changes Expression. Can they still replace that word? A shift worker reviews a time entry on a phone. Can they see which entry they are removing? Apply the [six threads and review questions](README.md#from-six-threads-to-one-design-language) to the work that needs to survive.

## 5 · Keep the edit

**Manuscript leads** because the selected words carry the meaning of an edit. Threshold keeps the current action reachable by preserving focus. Exchange keeps the control's value and feedback attached to the same element. Remounting a demo on preference change would discard the selection.

Run `node design/readiness.mjs http://localhost:4173 > /tmp/review.jsonl` against a built site. An optional second argument selects a route substring. Each row identifies the task and the exports sharing the example. The audit changes the site preference through all four Expressions under reduced motion at 320 px with touch and 1366 px with a mouse. It checks mounted roots, page width and the first focusable control's identity and value. Textarea also checks a backward selection. ScrollTop needs a scroll first. ClientOnly has no visual root of its own, so check its browser content.

On `24fbcef5`, all 440 reference routes (446 distinct exports including shared pages) fit both widths. On initial load 345 routes held a control through all four changes at each width. ScrollTop was also checked after scrolling. The server inventory separately exercised 438 examples and checked AudioPlayer, ReadingProgress and ScrollTop after mounting. Use `node design/migration.mjs --remaining` for source coverage, `node design/pilot/inventory.mjs` for inheritance and `node e2e/interact.mjs chromium` for keyboard and pointer tasks.

The initial scan flagged bounding boxes on 215 component routes below 44 px on touch and 152 below 32 px with a mouse. These are candidates for review. A hidden input inside a large label, a separately clickable icon and an inline link need different judgments. Check the actual hit area before changing geometry. The audit cannot establish that every interaction works or that a reader understands the outcome. Keep individual observations and recordings outside the repository.
