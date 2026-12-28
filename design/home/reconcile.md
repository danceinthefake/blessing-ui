# Experiment 9.12 · Still 22 hours

Wednesday’s lunch break counted as work. Friday’s late handover went unrecorded. Rina removes one hour and adds another. Bayu sees 22 hours twice. A glance at the total could easily hide both corrections.

## Try both layouts

Run `node design/home/serve.mjs` and open [the two corrections](http://127.0.0.1:4291/#reconcile). Choose Bahasa Indonesia and 360 px. Check Wednesday in A. Switch to 260 px and check Friday in B. Both views share the checks. Bayu still owes Rina a decision.

**A** applies the [9.11 rule](surfaces.md) to two reasons. Below 300 px of table space, both follow the total. With more room they sit in a fourth column. **B** gives each reason the full width directly under its shift. Both label each reason with the day and signed change.

## Decision

Use **B for multiple corrections**. Keep each reason directly under its shift at every panel width. Bayu can find Wednesday’s explanation in the same place after resizing the panel or changing languages.

At 360 px in Indonesian, Friday’s reason takes two lines in B and seven in A. In English, B costs 16 px of height at that width. At 560 px, A saves 39 px in both languages. We accept the extra height to keep each correction and its reason together. A remains available for comparison.

Manuscript leads because Bayu must connect each number with its explanation. Exchange gives Rina’s account a place beside the correction. Threshold keeps checking both reasons separate from approving the week.

## Evidence

Measurements updated in [9.13](expressions.md) after restoring Inter. Card heights in CSS pixels at a 1440 px window, including titles and checks.

| Panel limit | English A | English B | Indonesian A | Indonesian B |
| --- | ---: | ---: | ---: | ---: |
| 260 px | 496 | 480 | 538 | 522 |
| 360 px | 443 | 459 | 590 | 459 |
| 560 px | 382 | 421 | 401 | 440 |

Run `node design/home/check-reconcile.mjs`. Chromium checked both layouts together across two window widths, three panel limits, two languages and three moods with Megumi. All 36 axe scans passed. Keyboard checks survived width and language changes, both totals stayed at 22, and reset cleared both views. These measurements establish fit. A reader study is still needed to learn which layout helps people catch both changes more reliably.
