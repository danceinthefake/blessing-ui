# Experiment 9.5 · The same decision in two languages

Bayu starts a note in Indonesian while the Timesheet controls are in English. He changes the block language halfway through. The labels should change. His own words, the corrected hours and the person waiting for his decision should stay put.

The writer has a similar problem. Switching to Indonesian after accepting Maya’s suggestion must leave the English sentence intact. If confirmation went missing, the next action must still check delivery.

## Judgment

Keep language and panel width as independent controls in the preview. Start in English with automatic sizing. At 260 px, let the second action wrap onto its own line. Keep it after the first action in reading and keyboard order. The four Expressions share those rules.

Manuscript leads when the original sentence or corrected shift needs to stay recognizable. Threshold keeps the action and recipient together when a longer label wraps. Exchange distinguishes **Kirim ulang balasan** (retry) from **Periksa pengiriman** (check delivery).

## Try it

Run `node design/home/serve.mjs` and open either example.

1. In [Timesheet](http://127.0.0.1:4291/#timesheet), type a note for Rina. Choose **Bahasa Indonesia** under **Block language** and **260 px** under **Panel width**. Check your note and the 23-hour total. Approve or return the correction. Switch back to English and check the result.
2. In [Chapter](http://127.0.0.1:4291/#chapter), choose **Confirmation lost**. Apply the edit, change the language and try **460 px**. Choose **Periksa pengiriman**. The private draft should still show one edit and one reply attempt.

The width applies to each panel. If two panels cannot fit together, they stack. If one panel exceeds the available space, it shrinks and the preview reports the available width.

The language setting covers the task. The surrounding documentation, API reference and preview controls stay in English. The chapter and its line comparison retain the language of the original manuscript. Notes remain verbatim. Timesheet uses the library’s Indonesian approval labels with overrides for this example.

## Evidence

Run `node design/home/check-languages.mjs` for both blocks × two languages × two panel widths × four Expressions. The test measures the panels, checks the order and separation of the actions, switches language and width during each task, then verifies the result. It also checks the 460 px setting in a 320 px viewport.

| Expected | Observed in Chromium |
| --- | --- |
| Both requested widths fit on desktop | Both panels measured 260 px or 460 px in each of the 32 combinations. |
| Changing settings preserves the task | The sentence and edit counts survived recovery. Bayu’s note survived the switch and the decision. |
| A narrow screen remains usable | Both mobile checks passed. A 320 px viewport left 288 px for a panel. |
| Previous behavior stays intact | The Chapter and Timesheet regression suites cover the original English flows. |

The browser checks use reduced motion. They do not establish translation quality or screen reader comprehension. Ask Indonesian readers who will see their note and what a second click would send.
