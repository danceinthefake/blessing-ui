# Experiment 9.4 · One word later

“The train left at six.”

Maya suggests adding “last”. With that one word the reader knows why the girl on the platform can’t wait for the next train. The writer accepts the change. The reply fails. Does the writer have to make the change again?

## Judgment

Keep the writer’s draft and Maya’s suggestion in separate panels. The draft moves forward when the writer accepts. The comparison stays anchored to the version Maya read. After the interruption, put the recovery action beside the decision and show how many edits and reply attempts have occurred.

Give **Retry reply** and **Check delivery** different jobs. A known failure permits another attempt. A missing confirmation calls for a lookup when the service supports one.

## Try the block

Run `node design/home/serve.mjs`. Open [One word later](http://127.0.0.1:4291/#chapter) or choose **Review Maya’s edit** under **Publish a story** in [Explore](http://127.0.0.1:4291/#explore).

1. Leave **Reply fails** selected. Choose **Apply and reply**. Compare the private draft with the sentence Maya read.
2. Change Expression and open **Inspect Diff**. Return to the retry. Check the edit count before and after sending again.
3. Start again. Select **Confirmation lost** and decline the suggestion. Check delivery. Look for any change in the sentence or the number of attempts.

## How the story guides the design

Manuscript leads in the reading panel. The sentence sits in its paragraph so readers can judge the effect of “last”. Threshold leads at the choice. Before acting, the writer sees that Maya will receive only a decision. Exchange leads during recovery. The status identifies what happened to the draft and what the writer knows about delivery.

The development version of `BlessDiff` compares two fixed lines. Its +1 and −1 count lines. The block separately counts saved edits. The simulated mailbox accepts only an accepted or declined decision. Looking up a receipt reads the existing decision. The shared reference dialog keeps the current action available, and the settings bar works the same way as in [Timesheet](timesheet.md).

## Proof and limits

Run `node design/home/check-chapter.mjs`. Chromium exercises each row in all four Expressions. Each run changes Expression before recovery, visits the Diff API, returns by keyboard focus and checks the draft, both comparison inputs, counts and final receipt.

| Decision | Interruption | Recovery | Expected edits | Expected reply attempts |
| --- | --- | --- | ---: | ---: |
| Accept | Reply fails | Retry reply | 1 | 2 |
| Decline | Reply fails | Retry reply | 0 | 2 |
| Accept | Confirmation lost | Check delivery | 1 | 1 |
| Decline | Confirmation lost | Check delivery | 0 | 1 |

All 16 recoveries matched the expected counts. The 52 axe and layout scans passed. The browser run pairs Expressions with widths from 320 to 1280 px, cycles moods and palettes, and uses reduced motion. Leaving or reloading resets the draft and reply. The [block link](../revalidation.md#phase-264--the-missing-receipt) keeps the chosen simulation and Expressions. It has no delivery service or persistent draft. Reader trials should ask which revision Maya has and whether another click will send anything.
