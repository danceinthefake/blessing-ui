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

## 8 · Reach the intended action

**Threshold leads** when a tap removes a chip or closes a message. The thread of possibility and commitment matters here. Reaching the action should be deliberate even when the label is short. Manuscript keeps the item beside the action. Exchange keeps the label and the response legible. Use the existing `--bless-target-min` of 44 px on coarse pointers and 32 px otherwise.

A nine-point hit test on each sampled control confirmed that chip removal and banner dismissal grew from 24 × 24 to 44 × 44 on touch and 32 × 32 with a mouse. At 320 px, tree rows grew from 32 to 44 px high, suggestions from 30.8 to 44 and breadcrumb links from 20.8 to 44. Checkbox, radio and switch inputs already had large clickable labels. Count that area and keep their appearance.

**Manuscript leads** in a code header. Even when the page fit at 320 px, the file name and Copy label split across lines. Let whole tabs wrap. Threshold keeps Copy reachable on a new row and Exchange keeps its confirmation on the same button. The audit checks the sample labels in all four Expressions.

**Exchange leads** when the reader scrolls back through a conversation. The Latest action offers a way back to the end. Manuscript keeps earlier messages still and Threshold leaves the jump to the reader. Exercising the scroll in `node e2e/motion.mjs` exposed a 200 ms fade that an initial render missed. With system reduced motion the button now appears immediately.

Across 976 route and width combinations the follow-up found no overflow or lost edits on the tested paths. The number of component routes with a small bounding box fell from 215 to 203 on touch and from 152 to 147 with a mouse. Accounting for the three native choice labels left 190 and 134 respectively. Another 22 touch and 17 to 18 mouse block frames had candidates as dynamic content loaded. These counts include inline links and visually hidden controls. Each candidate needs individual review before classifying it as an accessibility failure. The audit fails on undersized controls in the targeted set. It does not certify every action on a page.

At 320 px, axe reported no violations in the sampled guides, Checkbox, Chip, CodeBlock, Tree, Trip and Timesheet in all three moods. In the sampled button states across six palettes and three moods the lowest text contrast was 4.51:1. In forced colors, the action, select, code toggle and guide link each retained a 2 px solid focus outline. A phone Inbox assertion now waits for a mounted list with a visible message after reload before checking which pane is shown.

The Svelte consumer build dropped from 89,912 to 89,778 B of gzip CSS. It no longer ships unused Vue transition rules for six more components. The Svelte transitions and archived Vue styles remain in their respective implementations. JavaScript changed from 404,894 to 404,898 B. The budgets remain 90,000 and 430,000 B respectively. Button alone stayed at 4,427 B CSS and 1,672 B JS.

### What moved during loading

The paired Blessing UX 0.2.0 recordings covered 320, 360, 768 and 1366 px. **Manuscript leads** on first paint because a worker should see the week they are about to send. Threshold keeps the actions in place. Exchange shows the corresponding totals from the first frame. Two things changed the layout. The block entry was called `index.svelte` but its stylesheet was named for the block. Follow the Vite manifest for each frame. The offline adapter also waited to supply a week it already knew. Give each render a fresh snapshot. Adapters without one still load on mount.

The 320 px Timesheet page shift score fell from 0.678 to 0.0001. In the four follow-up recordings it never exceeded 0.0001. These are local page-load observations. The 320 px frame used about 800 B more gzip across HTML, scripts and styles. In Trip, correcting line height cleared the 2 px overlap between the city, temperature and condition.

Keep Start and Send the week in separate tasks. Starting the timer has no approval effect. The day total can equal a lone entry while still answering a different question. A framed code example shows the component's own boundary inside the demo. Retain it. Spacing warnings in the example gallery and small load shifts on Chip remain for review.

## 9 · Upgrade without losing the chapter

**Threshold leads** because adopting a new API changes what a project can run. The [upgrade guide](../MIGRATING.md) identifies the release boundary before the first import. Manuscript keeps the same chapter and action across the two guides. Exchange makes the result observable with Read, Undo and a rollback procedure.

- Run `pnpm --dir apps/docs-kit install --frozen-lockfile` if the docs build has not installed its dependencies. Run `pnpm --filter docs check:published`. The configuration points the demo imports at the pinned package in docs-kit. All 484 Svelte demos passed against 0.16.0.
- The built site supplied 148 source files for 48 blocks. Their paths and contents matched the CLI templates in 0.16.0. The live preview can show improvements before the next release. Keep the published source available to readers who copy a block.
- After `pnpm build:fast`, run `node e2e/consumer-svelte/check.mjs`. It installs a local tarball in a separate project. The [chapter example](../e2e/consumer-svelte/Chapter.svelte) uses the new API in that project. The consumer measures Button and the entire catalog separately.

The release helpers inferred 0.17.0 from the unreleased notes in a simulation. The package version, published CLI reference and release size table stay at their existing values. Publishing requires a separate decision.
