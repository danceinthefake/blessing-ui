# Phase 13.5 · Where did the projects go?

A team opens its workspace before a review. The project list is blank. Someone asks whether they need to start again.

The server took too long to reply. That explains the blank space. The team still has no evidence about the number of projects or their contents. Open [the studio](http://127.0.0.1:4290/), choose **Block** and activate **Reload projects**. Three names appear. Only now can the interface answer the question.

Try again. Choose **Error**, reload and immediately select **Empty**. A second later, the empty preview is still there. The reader chose a different example while the first one was waiting. That choice stands.

**Judgment.** Keep the timeout, the wait, the empty result and the returned list distinct in every Expression. Give the team one recovery action. Let the result end the story.

## What the team knows

A producer looking for a chapter and an office coordinator looking for a project plan face the same uncertainty. **Possibility and commitment** asks us to wait for evidence before saying the workspace is empty. **Belonging and voice** gives the reader control over what to inspect next, even while a request is pending.

[Google Drive’s troubleshooting guide](https://support.google.com/drive/answer/2456903?hl=en) treats loading trouble as a problem to investigate. [Asana’s connectivity guide](https://help.asana.com/s/article/troubleshooting-browser-and-connectivity-issues) offers a service status check. The [copyable example](../apps/docs/blocks/states/index.svelte) has no service to check. We removed the placeholder status link, the inactive creation button and the promise that the work was safe.

| Moment | Lead and reason | How the other principles help |
| --- | --- | --- |
| The server times out | Manuscript keeps the subject, cause and action together in Alert. | Exchange names the failure. Threshold offers one Button to reload the list. |
| The reader retries | Threshold limits the action to a read. | Manuscript keeps the project region in place. Exchange reports the wait immediately. Skeleton shows the shape of the expected rows after 200 ms. |
| A response arrives | Exchange gives the count and names together. A successful response with zero projects gets its own Empty message. | Manuscript keeps the names in one List. Threshold leaves the reader free to stop. |
| The reader changes previews | Threshold cancels the outstanding timers. | Manuscript keeps the chosen Toggle pressed in the group. Exchange leaves focus with the reader. |

The [guide](../apps/docs/blocks/states.md) distinguishes the 900 ms simulated reload from the **Loading** preview, which waits indefinitely. The status sits outside the busy part of the region. Focus moves to the region as the reload button disappears. The response updates its contents without moving focus a second time. [Back to example](pilot/README.md#recover-a-project-list) returns to the reload button when present and otherwise to the project region.

## Four ways to read the same result

| Expression | What to look for | Judgment |
| --- | --- | --- |
| Continuity | The alert marks the failure along one edge. The list’s cue follows the returning content. | Keep one cue for the whole list. Three names arrived in one response. |
| Composition | Paired edges hold the error together. A single frame encloses the returned names. | Group by outcome. Separate frames around each name would imply separate decisions. |
| Dialogue | The heading is underlined and the corner links the prompt with the reply. | Let **Reload projects** answer the prompt directly. |
| Narration | The reading face carries the explanation and a closing rule marks the end. | End with the names. Each project used to repeat the same date. |

Set **Section** to Dialogue and **Outer card** to Composition. Turn off the card’s motion. The card keeps its own frame while the project controls retain Dialogue and the list keeps its optional cue. The three ListItem components opt out of individual cues. Turning application motion off removes the inherited cue. System reduced motion also stops the skeleton pulse.

## What we checked

The [Chromium exercise](pilot/blocks.mjs) covered 96 combinations of four states, four Expressions, three viewport widths (260, 460 and 1280 px) and two scenes (English in Daylight and Indonesian in Night). All fit and passed axe. The keyboard checks covered focus return, moving away during a reload and interrupting a response. The selected preview stayed underlined in forced colors.

The four preview buttons and reload action met the 32 × 32 CSS px pointer minimum. At 260 px the controls split into two rows of two above the result. All five targets met 44 × 44 with simulated touch in all four Expressions.

The blessing-agent token, state and ergonomics checks passed. Six of eight layout captures passed without findings. We kept two flagged treatments after review. The leading rule identifies the shared danger Alert in Continuity. The temporary gradient marks the list’s arrival. Removing the repeated row cues left one signal for that event.

The contrast check sampled the controls, alert, status, list and empty message across four Expressions, six palettes and three moods. All 42 distinct sampled pairs met the design thresholds. The selected label has little margin, so recheck it after any palette change.

| Sample | Lowest ratio | Target |
| --- | ---: | ---: |
| Selected label, Megumi | 4.51:1 | 4.5:1 |
| Idle label, Golden Hour | 5.81:1 | 4.5:1 |
| Idle edge against its fill, Golden Hour | 3.78:1 | 3:1 |
| Reload focus and selected fill against the surface, Izumi in Night | 3.47:1 | 3:1 |

## How far the evidence reaches

The [source inventory](migration.mjs) found 446 public components. Of these, 415 resolve their own presentation, 30 forward both choices to a child and ClientOnly supplies context without a visible root. Run `node design/migration.mjs --all` to follow the forwarding paths and see the six [private helpers and their owners](migration.md#batch-5--recover-a-project-list). The scan checks the repository’s current export and import conventions.

| Check | What passed across all four Expressions with motion off |
| --- | --- |
| [Documentation examples](pilot/inventory.mjs) | 439 basic examples rendered on the server. AudioPlayer, ReadingProgress and ScrollTop exposed their roots after mounting in Chromium. BrowserBasic demonstrates browser runes in plain HTML and is excluded. |
| [Built blocks](pilot/block-ssr.mjs) | The package registry and 48 entry files matched the documentation sources. 44 blocks rendered on the server. Health, Product, Profile and Station exposed their roots after mounting. |

The clean documentation build generated 585 pages. In the built [Page states guide](../apps/docs/blocks/states.md), Chromium loaded all three projects, kept **Empty** after an interruption and showed the updated block under **Show code**. At a 360 px viewport, the preview content fit its 320 px frame.

The inventory checks inspect Expression attributes on rendered elements. A component can share an example with another, and a closed panel can hide a later interaction. Only the project recovery block received this round’s full interaction review. Real network failures, other browser engines, physical touch devices and spoken feedback remain open.

For the next participant session, pause at the timeout and ask how many projects the team has. Then show **Empty** and ask again. The distinction we hope to hear is “I can’t tell yet” followed by “None.”
