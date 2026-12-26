# Phase 18 · Which starter did I download?

A developer opens [Friday’s handover](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project). They choose Izumi for the night shift. While the starter is being prepared, they change the palette to Megumi. The page changes. A file arrives. Which palette will they find when they open it?

In the first rehearsal the request still carried Izumi. The confirmation appeared under Megumi. In a second run the developer went back to the playground and the browser still started the download.

## Design review

**Possibility and commitment.** Choosing a different palette should stay easy. Starting a download is a separate decision. **Consumer becoming creator** gives the developer a way to verify that decision by running the project. A writer taking [Maya’s chapter](http://127.0.0.1:4291/#project) into an editor needs the same guarantee as a team adapting the shift handover.

**Threshold** leads while the developer decides. An edit or a departure ends the pending request. Only a fresh action can request the revised file. **Manuscript** keeps the passage and seven settings above that action. **Exchange** tells the developer what happened and how to try again. The browser can accept a request before anyone knows whether the file was saved.

[Spring Initializr](https://spring.io/guides/gs/uploading-files/) puts project choices before generation. [Quarkus](https://quarkus.io/guides/extension-codestart/) carries selected extensions into starter code. Here the settings are already chosen. Give the developer a short review, then a single download action and a way back to edit.

**Continuity** keeps the action in place as its status changes. **Composition** groups the settings with the passage. **Dialogue** answers an interrupted request beside its trigger. **Narration** leads from the opening lines to the first reading decision in the running app. The project page uses one layout. All four Expressions remain choices for the example inside the starter.

## What happens now

| What the developer does | What the page can promise |
| --- | --- |
| Changes a setting during preparation | The page aborts the fetch and explains that no download started. Focus stays on the setting. The developer can review the changes and download again. |
| Returns to the playground, then comes back | The example survives. The previous request cannot start a download on either page. |
| Switches back to Izumi while an old reply is still on its way | Each attempt has its own lifetime. Even an identical selection cannot revive the old attempt or clear the busy state of a newer one. |
| Copies a link, then changes the settings | A late clipboard reply cannot claim success for the new settings or reveal an old manual link. The browser may already have written the previous link. Copy again to get the new one. |
| Changes the settings after the browser accepts the file | The confirmation clears. The earlier file keeps its original settings. The page cannot recall a browser download. |

**Judgment.** Keep the explicit retry. Automatically downloading Megumi would make a palette change start a file transfer. Finishing Izumi would leave the developer to discover the mismatch after unpacking the archive. With a fresh click, the choice on the page and the request agree. The local server may still finish packing a discarded archive.

The summary now groups each setting with its value. The repeated passage label and numbered captions are gone. The button moved from 825 to 656 px below the top of the page at 1366 px wide. At 820 px the instructions follow the full summary. At 320 px the two actions stack and reaching them still takes a scroll.

## Rehearsal and limits

Start the [local preview](participant.md#run-a-session). To try the interruption, slow the network in browser developer tools, open Friday’s handover and choose **Download starter**. Change **Palette** while the message says the project is being prepared. Wait for the first request to settle. Download again and check the palette in the extracted `reading-list/index.html`. Repeat with **Edit in playground** during preparation.

- [Delayed responses](home/check-download.mjs) · Run `node design/home/check-download.mjs`. Eight controlled actions produced one download with Megumi and Narration. The test holds the response body past cancellation, simulates clipboard success and failure, checks keyboard activation and runs four axe scans. Its download contains the request parameters for inspection.
- In a separate run against the local server, Chromium held the real Izumi response until a Megumi retry started. Only one archive reached the browser. Its HTML selected Night and Megumi, and its excerpt contained the handover and Narration.
- [Real starters](home/journey.mjs) · Run `node design/home/journey.mjs`. The handover and chapter installed, built and ran. Both copies of `Excerpt.svelte` matched their playgrounds byte for byte. Twelve axe scans passed across the project pages and running apps.
- [Example links](home/check-links.mjs) · All 3,456 settings combinations round-tripped. Manual copying worked in each Expression. The [session rehearsal](home/check-session.mjs) passed the handover download and 66 axe scans across the participant tasks.
- Blessing Agent 0.2.0 · The layout checks passed at 320, 820 and 1366 px, along with the token check. Both actions were 48 px high. The narrower one measured 143 px wide. The lowest sampled text contrast across 64 distinct pairs, six palettes and three moods was 5.21 to 1 for the Eriri copy action in Daylight.
- The flow model reached nine states through 44 transitions without a deadlock. The state recording reported no faults and restored both changed selectors on reload. It did not classify the inline status as a loading state. The delayed-response test checks that message directly.

These checks used Chromium. They cannot tell us whether someone notices the interruption, especially on a phone where the action can be below the visible area. In a participant session, ask which file they expect to find before they open their downloads. Screen reader and other browser checks remain open.
