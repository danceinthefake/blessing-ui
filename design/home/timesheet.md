# Experiment 9.3 · One extra hour

Rina stayed late to hand over the keys. Her timesheet reached Bayu, but she still needs his decision. As Bayu starts a note, he pauses to check who will see it. Can he inspect the component and come back without losing the draft or deciding by accident?

## Judgment

Keep the comparison beside the decision on wide screens. At narrow widths, put the comparison first. Highlight the changed row and retain both weekly totals. A reviewer can trace the extra hour to Friday even without the accent color.

Keep **Return to Rina** explicit. Rina can correct the record and resubmit. Approval leaves processing with payroll. Both outcomes name who acts next.

## Try the block

Run `node design/home/serve.mjs`. Open [One extra hour](http://127.0.0.1:4291/#timesheet) or choose **Approve hours** and **Review the extra hour** in [Explore](http://127.0.0.1:4291/#explore).

1. Compare Friday’s shift and the totals. Type a note for Rina.
2. Change Expression or mood. Open **Inspect ApprovalFlow**. The example shows the current decision and leaves the draft out of the reference.
3. Press Escape to return to the inspector trigger. Reopen the panel and choose **Return to note** to resume typing.
4. Choose **Approve 23 h**. Check who still has work to do. Select **Review again** to clear the simulated decision and note, then try **Return to Rina**.

## Design decisions

Manuscript leads while Bayu compares 8 and 9 hours. The weekly totals follow from those same entries. Threshold leads before he acts. The two buttons state the quantity and the recipient, and the note names its reader. Exchange leads after the decision. The result stays visible with Bayu’s note, and the inspector explains how the component represents it.

The live block uses the development version of `BlessApprovalFlow`. The reviewer and status come from one step. Its `ondecide` callback updates the local example. “Returned” maps to the component’s `rejected` value. The shared reference dialog gives Button and ApprovalFlow the same keyboard behavior while each example chooses where to resume.

## Proof and limits

Run `node design/home/check-timesheet.mjs`. Chromium exercises both outcomes across four Expressions and three moods, pairing each Expression with one width from 320 to 1280 px and cycling the six palettes. It checks the catalog entry, totals, note preservation, trimmed result, keyboard focus, reset, touch targets and 48 axe and layout cases. Run `node design/home/check-reference.mjs` for the original Button journey.

This is a standalone local review. It starts with a delivered correction and resets when you leave the page. No message or payroll change leaves the browser. The existing published Timesheet block remains separate. Reader trials should ask whether Bayu’s approval means Rina has been paid and whether she can revise a returned entry.
