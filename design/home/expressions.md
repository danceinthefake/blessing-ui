# Experiment 9.13 · One request, four Expressions

The writer has saved draft 5. Maya still has revision 4. Rina has saved 23 hours. Bayu has yet to receive the request. While each person waits, the application switches from Continuity to Narration. Can they finish the same delivery without losing their place?

## Judgment

Keep **all four Expressions**, with **Continuity as the default**. Each gives the reader a different way to follow the same facts. Continuity marks the current status. Composition frames the evidence and the decision. Dialogue groups the request with its response. Narration puts the consequence after the evidence.

Exchange leads. The writer needs to know what reached Maya, and Rina needs to know whether Bayu has the request. Manuscript keeps the private draft and corrected hours intact. Threshold separates saving, delivery and approval. A change of Expression must never cross any of those boundaries.

## Try the interruption

Run `node design/home/serve.mjs`. Choose 260 px panels, then try each story.

1. In [Chapter](http://127.0.0.1:4291/#chapter), choose **Hold reply** and **Apply and reply**. Look for one edit and one attempt.
2. In [Correction](http://127.0.0.1:4291/#correction), choose **Hold submission** and **Save and submit**. Look for one save and one attempt.

In each story, expand **Expression inheritance**. Set the application to Narration, the section to Composition and the component to Dialogue. Change the section to Continuity, then clear the component and section overrides in turn. Try **Structure only**. The action stays **Finish delivery**. Complete the simulation once. Maya gets the decision and keeps revision 4. Bayu receives 23 hours and still needs to decide.

## What broke

A focused button can leave the screen without losing keyboard focus. In a 720 px tall window, switching a 260 px chapter panel from Continuity to Narration moved the button below the viewport. The stacked layout now scrolls just enough to reveal the existing focused control when a panel changes Expression. Using the toolbar leaves focus on the toolbar.

The preview also referenced an obsolete Inter asset. The direct switch test now requires Inter to load before measuring focus. The layout checks were repeated with the bundled font. In [9.11](surfaces.md) the narrow inline row grew from 101 to 143 px. In [9.12](reconcile.md) the 360 px Indonesian reason for Friday went from six lines to seven in A. It still takes two lines in B. Both reports now use the corrected measurements. The decision to keep reasons under their shifts stands.

## Evidence

The [acceptance tests](../expressions.md#acceptance-tests) cover both stories. The observations below come from Chromium and local simulations.

| Check | Expected | Observed |
| --- | --- | --- |
| Structure only | Each Expression keeps its reading order and distinguishing cue. | 24 layouts retained the status marker, frames, response edge or stacked sequence with artwork, color and motion disabled. |
| Accept or decline | Retry sends the decision once more and leaves the draft alone. | 16 chapter recoveries across failure and lost receipts. Accept applied one edit, decline applied zero. Known failures took two attempts. |
| Payroll | Retry reuses the saved correction. | 24 keyboard handoffs across failure, missing confirmation and held submission. One save and 23 hours reached review in every case. |
| Missing receipt | Look up the original delivery. | Both stories finished with one attempt. |
| Inheritance | The nearest override wins. Clearing it restores inheritance. | 72 states across a held reply, a held submission and Bayu’s unfinished note. Status text stayed unchanged during switches. |
| Direct switches | Keep the focused action visible and the request intact. | All 12 ordered pairs in both stories passed under both motion settings. No extra status mutation or attempt occurred during the 48 switches. |
| Motion | System reduction and local disable both suppress movement. | Both settings kept the held actions static. The separate reversible reading example also passed mid-animation undo in all four Expressions. |
| Keyboard and announcements | Focus follows the task and each result is announced once. | Focus and browser status checks passed. See [9.14](accessibility.md) for the subsequent Orca trial. |
| Language and width | English and Indonesian fit at 260 and 460 px. | 48 combinations passed across Chapter, submission and review, plus three mobile checks. |
| Color and mood | Each width supports four Expressions, six palettes and three moods. | 432 opening layouts passed for the sampled text, controls and focus colors. |

Run the checks from the repository root.

```sh
for study in expressions inheritance chapter correction timesheet structure motion languages contrast
do
  node "design/home/check-$study.mjs" || exit 1
done
```

The direct switch test changes application settings programmatically while the action has focus. The inheritance test uses the preview controls. The motion test reverses a reading preference. Neither story offers undo for a delivered request. Listening trials and reader comprehension remain open. These tests cannot establish production delivery guarantees.
