# Experiment 9.1 · The last train after dark

Maya still needs revision 4. The author switches to Night just as delivery fails. Can they see what was saved, who is waiting and which button will help?

The first Story panels prototype let a dark browser preference put pale text on a pale card. Body contrast fell to 1.11:1. Pinning the preview to Daylight fixed the immediate problem. This experiment asks whether we can offer the other moods safely.

## Judgment

Keep **Story panels** and open in **Daylight with Megumi**. Offer Golden Hour and Night in the header. The same train passes the same town. The sky changes and lights come on in the carriages. Keeping the scene in its own panel gives the title, explanation and actions a predictable background.

Manuscript leads when readers look for the chapter and revision. Threshold makes the recipient and privacy promise visible before sending. Exchange leads after the failure. The sentence names what was saved and the retry stays in place. These decisions hold across all four Expressions.

## Try it

Run `node design/home/serve.mjs` after the [starter setup](journey.md). Open [Story panels](http://127.0.0.1:4291/#b).

1. Select **Send for review**. Leave the failed delivery open.
2. Choose **Golden Hour** and **Night** next to the palette. On small screens use the sun or moon control. Change Expression and palette. Check that revision 4 still awaits delivery.
3. Retry, then switch to Timesheet. The approval request has its own history.
4. Open the [playground](http://127.0.0.1:4291/#playground) in the same tab through the header. Follow **Build this app**. The selected mood and palette travel into the starter’s HTML. As of [9.15](return.md), reloading the guide, playground or project restores the linked settings. **Reset settings** in the playground restores Daylight and Megumi.

Mood sets the page and component surfaces together. Palette supplies the accent. Golden Hour deepens accent text against the warm canvas. Night uses dark lettering on the bright introductory action. The packaged Button keeps its own color pair. Night uses existing dark block screenshots. Golden Hour uses the existing light ones.

## Evidence

Measured foreground against background in the live Megumi example, with the browser requesting dark colors.

| Mood | Body | Selected tab |
| --- | ---: | ---: |
| Daylight | 15.26:1 | 5.23:1 |
| Golden Hour | 15.17:1 | 6.43:1 |
| Night | 13.56:1 | 7.92:1 |

Run `node design/home/check-moods.mjs` to repeat the Chromium checks. It samples 3 moods × 6 palettes × 4 Expressions, keeping the same retry button mounted. The lowest sampled text contrast was **4.51:1** on the Megumi retry button. The lowest sampled control border was **3.78:1**. The Get started focus outline reached at least **13.07:1** against the canvas.

The 45 axe and overflow checks cover 18 mood and palette combinations at paired widths from 320 to 1280 pixels, plus nine desktop views per mood with Megumi. Run `node design/home/journey.mjs` to build the downloaded Night starter and use it in Chromium.

A separate Waterfox screenshot checked the original Daylight failure under a dark preference. The full matrix ran in Chromium. These checks cover the local prototype. The published documentation, all possible interaction states and reader comprehension still need separate review.
