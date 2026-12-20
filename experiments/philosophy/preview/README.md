# Experiment 3 · Expression studio

A writer has an edit to consider. Applying the edit, telling the editor, and sending the revised chapter are three different actions. Can someone tell them apart in each of the [three design languages](../languages.md)?

From the repository root, run `node experiments/philosophy/preview/serve.mjs` and open [the preview](http://127.0.0.1:4285/). All interactions are local simulations. Reloading clears the session.

## Compare the same decision

Start with Studio, Megumi, and motion off. Keep Continuity selected for the first pass.

1. In **Manuscript**, compare the current and proposed lines. Which revision does Maya have?
2. Switch to **Threshold**. Toggle the original and preview. Predict what Maya will see when you apply the change.
3. In **Exchange**, choose “Decide later.” Return to Manuscript and resume. Apply the edit. Check the local copy, receipt, and notification before sending a new revision.

Switching direction, Expression, or palette preserves the decision. Each scenario keeps a separate review. Reset scene restarts just that scenario. “Try an interruption” also restarts the current scene. Test a lost receipt, a conflicting edit, a closed change window, and a failed reply. Retry the reply and check that the private change stays intact.

Repeat with Payroll and Family. Open “Read the guide” for a short exercise tailored to the current scenario, direction, and Expression. Try all four Expressions with motion on and off. Record which version people identify first, any accidental sharing, and whether they can recover without help.

## What this tests

The review action, surrounding block, and guide are prototypes. The Expression switch applies to this preview as a whole. Component overrides, persistence, real network requests, and integration with the published package are outside this experiment. No participant study has been conducted.

With the local server running and Playwright Chromium installed, run `node experiments/philosophy/preview/check.mjs`. It checks for horizontal overflow in all 36 combinations at five widths, exercises recovery in Studio, and checks reduced motion and dialog focus.

Continue to [Experiment 4 · Component studies](../components/README.md).
