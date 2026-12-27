# Phase 22 · Friday can wait

A developer opens Friday’s handover in Narration and chooses **Download starter**. The connection stalls. It’s time to leave. Can they stop waiting, keep their settings and copy a link for tomorrow? The writer taking *The last train* into a new app needs the same choice.

[Phase 18](project-download.md) stopped a request if the developer changed a setting or left the page. Neither is a good way to say “stop this download.” Both actions stayed unavailable while the server was preparing the file. In the original page a mouse press begun during that wait could even launch a retry or copy a link as the failure arrived.

## What to preserve

**Possibility and commitment** separates choosing the example from asking for a file. **Consumer becoming creator** depends on the developer being able to pick up the work later. **Threshold** leads while the developer can still withdraw the request. **Manuscript** keeps the passage and seven settings together. **Exchange** distinguishes stopping preparation from a file already handed to the browser.

| Expression | What the project page should preserve |
| --- | --- |
| Continuity | Keep the download action in place through interruption and retry. |
| Composition | Keep the stop action with the progress message, separate from the example choices. |
| Dialogue | Answer the person’s decision to stop, even when the server replies late. |
| Narration | Leave a clear path from the saved handover to the link or the next download. |

The page uses one layout. The four Expressions belong to the example inside the project.

## Expected behavior

Give the developer an explicit way to cancel before the browser receives a file. Leave the summary and URL intact. A late response must never start a download, erase newer feedback or unlock a second request. A press begun on either unavailable action must leave the result alone. A fresh press can copy the link or retry immediately.

## Decision

Keep **Cancel** beside “Preparing your project…” for as long as there is a request to stop. Focus returns to Download if Cancel disappears under the keyboard. A developer who has moved on keeps their place. The same press guard now protects the two project actions and BlessButton. At 320 px the space between the project and its instructions grew to 48 px so the break between sections stays larger than the gaps inside them.

Open [Friday’s saved settings](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project) with a slow connection. Cancel while the file is being prepared, then copy the link. Tomorrow the same link should reopen the same summary.

## What we observed

Before the change, pressing either unavailable action and releasing it after failure could start a second request or replace the error with “Link copied” in Chromium and Firefox. After the change both browsers kept the error until a fresh press.

- `node design/home/check-download.mjs` and its `--firefox` run each exercised 14 controlled actions. Only the intended file reached the browser. The checks cover late responses, keyboard and pointer cancellation, completion while Cancel has focus and changes to the settings. Six axe scans per browser reported no violations.
- `node design/home/check-links.mjs` round-tripped 3,456 settings combinations and four manual links. The package build, package lint, Svelte tests and 96 Chromium held-press cases passed.
- Blessing UX found no layout violations at 320 or 1366 px. Cancel measured 56 × 48 px. The seven-state model had no dead ends across 17 transitions. The recorder did not recognize the inline progress message as a loading state, so the browser checks control completion explicitly.

Cancellation stops the client from starting a download. The server may finish packing the small archive. The browser owns a file once the download starts. This control cannot recall that file or cancel an operating system clipboard write.
