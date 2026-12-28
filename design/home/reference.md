# Experiment 9.2 · Return to the unfinished action

Maya hasn’t received revision 4. The writer sees **Retry delivery**. A developer building this interaction wants to know whether clicking again would save a second copy. Can the reference answer that question while the failed example is still in front of them?

## Judgment

Keep a short, contextual Button reference beside the live action. Start with the consequence of the next click. Then show the markup, the handler’s responsibility and the defaults. Keep the full published guide available below the example for readers exploring the whole component.

This order matters in the Timesheet example. Bayu can receive the request while approval is still pending. The component calls the supplied handler. The application owns both delivery and approval, so a successful click alone cannot establish either result.

## Try it

Run `node design/home/serve.mjs` and open [Story panels](http://127.0.0.1:4291/#b).

1. Choose **Try a component** and **Send for review**. Leave the delivery failure on screen.
2. Open **Inspect Button**. Check which revision is saved and which part of the work will run again.
3. Press Escape to return to the inspector trigger. Reopen it and choose **Return to “Retry delivery”**. The retry now has focus. Delivery still awaits your decision.
4. Press Enter. Inspect the result. Repeat with Timesheet and check who must still act.

Manuscript keeps the saved revision or hours visible. Threshold explains the consequence before the next click. Exchange leads during recovery, when the developer needs to distinguish the saved work from the failed delivery.

The example and the reference share the same status and action label. The local BlessModal inherits the current Expression. Its scrollable reading area leaves the return button in reach on small screens. Closing it leaves the original Button mounted. Only activating that Button advances the simulation.

## Evidence and limits

Run `node design/home/check-reference.mjs` for two tasks × three stages × four Expressions. Each Expression gets one paired width and mood. Chromium checks the label, status, focus, keyboard scrolling, touch target sizes, Escape, explicit return and axe results. The first pass caught a scrollable area without keyboard access. The reading area now has its own named tab stop.

These checks use a local simulation with reduced motion. The code excerpt shows the current label and refers to the example’s handler. It omits any real storage or network implementation. The full published guide is a separate destination. Test with readers to establish whether they can explain what retrying does without prompting.
