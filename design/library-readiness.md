# Library readiness

A writer selects “last” in a draft and changes Expression. Can they still replace that word? A shift worker reviews a time entry on a phone. Can they see which entry they are removing? Apply the [six threads and review questions](README.md#from-six-threads-to-one-design-language) to the work that needs to survive.

## 5 · Keep the edit

**Manuscript leads** because the selected words carry the meaning of an edit. Threshold keeps the current action reachable by preserving focus. Exchange keeps the control's value and feedback attached to the same element. Remounting a demo on preference change would discard the selection.

Run `node design/readiness.mjs http://localhost:4173 > /tmp/review.jsonl` against a built site. An optional second argument selects a route substring. Each row identifies the task and the exports sharing the example. The audit changes the site preference through all four Expressions under reduced motion at 320 px with touch and 1366 px with a mouse. It checks mounted roots, page width and the first focusable control's identity and value. Textarea also checks a backward selection. ScrollTop needs a scroll first. ClientOnly has no visual root of its own, so check its browser content.

On `24fbcef5`, all 440 reference routes (446 distinct exports including shared pages) fit both widths. On initial load 345 routes held a control through all four changes at each width. ScrollTop was also checked after scrolling. The server inventory separately exercised 438 examples and checked AudioPlayer, ReadingProgress and ScrollTop after mounting. Use `node design/migration.mjs --remaining` for source coverage, `node design/pilot/inventory.mjs` for inheritance and `node e2e/interact.mjs chromium` for keyboard and pointer tasks.

The initial scan flagged bounding boxes on 215 component routes below 44 px on touch and 152 below 32 px with a mouse. These are candidates for review. A hidden input inside a large label, a separately clickable icon and an inline link need different judgments. Check the actual hit area before changing geometry. The audit cannot establish that every interaction works or that a reader understands the outcome. Keep individual observations and recordings outside the repository.

## 6 · Read the whole row

The same audit now includes 48 block frames with their tasks from the block registry. At each width 38 held a focused control across preference changes. The packed block check (`node design/pilot/block-ssr.mjs`) covers 44 server renders and four browser mounts. The interaction suite exercises interruptions such as a failed unfollow and a rename clash. Run `node e2e/blocks.mjs chromium` to include the two narrow cases below.

- **Trip, Manuscript leads.** At 320 px a six-column forecast occupied 361 px of page width. Keep each day and its low and high together in two rows inside a narrow forecast. Exchange keeps the rain chance beside the condition. Threshold keeps the next day visibly separate.
- **Timesheet, Threshold leads.** The payslip's minimum column forced a 322 px page. Let that column fit its parent. A short ellipsis could also conceal the entry about to be removed. Manuscript keeps the full task on its own line in a narrow list. Exchange keeps the duration beside a distinct remove button with the shared touch minimum. Sending the week and approval remain separate.

Both pages now measure 320 px on a 320 px viewport in all four Expressions. The tests check the rightmost content as well as scroll width so clipping cannot masquerade as a fix. Container queries respond to the actual space in a block, including a narrow column on a wide screen. The first build reached 90,030 B gzip CSS. Reusing the target token and dropping unused Vue transition selectors from TabPanels brought it to 89,947 B. Svelte uses its own fly transition. The archived Vue source keeps its own styles.

## 7 · Return to the chapter

**Exchange leads** because a reader needs to see whether changing the presentation changed the saved action. Mark the chapter read, choose a different Expression and undo. The read status is local to this visit. Manuscript keeps the same scene and chapter in view. Threshold separates resetting local overrides from changing site preferences. “Consumer becoming creator” shaped the configuration disclosure. A reader can inspect and share a choice without sharing reading activity.

Try the [English guide](../apps/docs/guide/expressions.md) and [Indonesian guide](../apps/docs/id/guide/expressions.md). The preview uses the real application context, a section provider and Button props. Changing section motion leaves an explicit button setting alone. A system motion preference can still suppress both cues. Keep the application and button values visible even when they agree so that an override is easy to spot. The configuration is a preview for the next release.

At 320 × 640 the first button ended at y=646 in English and 730 in Indonesian. Moving the detailed exercise below the example and setting paragraph leading to 1.5 brought both to 518. The layout check also covered 360, 768 and 1366 px. The bilingual test in `e2e/expressions.mjs` passed in Chromium, Firefox and WebKit, including Enter, independent motion, all four cues, reduced motion, restoring a URL and resetting local choices. Axe reported no violations on either guide at 320 px in the three moods. These checks are automated.
