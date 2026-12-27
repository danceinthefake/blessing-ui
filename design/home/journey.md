# Experiment 8.5 · From a first look to a running app

A developer expands Friday’s handover, chooses Narration and turns off the cue. The snippet compiles in the playground. Will the same note still open that way in a fresh project?

The published 0.16.0 package lacks the Expression provider. The local preview now offers a small Svelte 5 reading list that includes the development package. The developer can mark the passage as read, then undo it. Reloading clears that reading status.

## Try the journey

With Node.js 26, pnpm and tar available, run these commands from the repository root after installing workspace dependencies.

```sh
pnpm --filter blessing-ui build
node design/home/serve.mjs
```

1. On [Story panels](http://127.0.0.1:4291/#b), choose **Get started**. Open **Try the Excerpt guide** in the component catalog.
2. Choose **Shift handover**, expand the note and select **Customize in playground**.
3. In the [playground](http://127.0.0.1:4291/#playground), choose Narration and Izumi. Disable animation and select 7rem. Copy the code.
4. Follow **Build this app**. Compare the settings with the passage you just read. Download the starter, extract it and open the resulting reading-list directory.
5. Run `pnpm install` followed by `pnpm dev`. Visit the address Vite prints. Collapse the handover, open its reader, press Escape and mark it as read.

The [project page](http://127.0.0.1:4291/#project) also works directly. A fresh visit starts with the chapter and Megumi. As of [9.15](return.md), the link restores the selected passage and settings after reload. The downloaded project preserves the settings from the moment the download started. [Changing the example or leaving during preparation](../project-download.md) cancels the pending request. Download again to use the new settings.

## Judgment

**Keep a working handoff from guide to playground to project.** The most important finding was a version mismatch. A copy button alone could leave a developer with a valid snippet that imports an unavailable API. The development archive closes that gap for local testing. The public launch still needs a published package with matching APIs.

Manuscript leads on the review screen. The title, opening lines and settings identify what will leave the playground. Threshold lets the developer return to edit or download. Exchange reports preparation and a retry path. Only the running application can confirm that the result works.

**Consumer becoming creator** turns the example into editable files. **Art and love** keeps the chosen passage intact. **Archetype and authenticity** distinguishes reading a handover from approving work. **Possibility and commitment** separates requesting a download from running a build. **Belonging and voice** keeps the reading decision local. **Comparison and self-worth** gives the developer a concrete way to check what carried over.

All four Expressions use the same source generator. The palette belongs to the document. The Expression and cue belong to the excerpt section. The reading-list action remains independent.

## Proof and limits

Run `node design/home/journey.mjs` after the package build. For each example the test interrupts a browser download, retries, extracts the actual archive into a temporary directory and compares Excerpt.svelte byte for byte with the clipboard. It installs the dependencies, builds the app, opens its production preview and checks the palette, Expression, motion, height, reader and reversible reading status. It scans the project page and the running application at 320, 820 and 1280 px.

The original check covered the handover. [Experiment 9.15](return.md) adds the chapter and interruptions to both paths. [Phase 24](../reading-mark.md) runs four installed apps, checks both input modes and follows the reading mark through a reload. The [playground checks](playground.md) cover the other palette and Expression combinations. Packaging runs on the local Vite server. It uses the most recent local Svelte build, so rebuild after package changes. No archive is checked into the repository.
