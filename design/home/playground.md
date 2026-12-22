# Experiment 8.4 · Adjust a working example

A developer expands a shift handover to find the courier's name. Now they want the same passage in Narration, with a shorter preview and no animation. Can they try that combination without losing the text they were checking?

Run `node design/home/serve.mjs`. Open the [Excerpt guide](http://127.0.0.1:4291/#excerpt), choose **Shift handover**, expand the note and follow **Customize in playground**. The [playground](http://127.0.0.1:4291/#playground) is also available directly.

## Follow the change

1. Select Narration. Try a different palette. The handover stays expanded and the palette selector in the header follows the swatches.
2. Switch off Expression animation. Choose a preview height of 7rem. Collapse the passage to see what the height changes.
3. Disable the focused reader. Inline expansion still works. Copy the example and check the initial value of `open`.
4. Choose Chapter. The two passages remember their expansion states separately. Reset settings restores Continuity, Megumi, animation, 9rem and the reader.

The guide and playground share the selected example, expansion states, palette and Expression in memory. The guide keeps the original lesson's height, motion and reader defaults. Playground settings survive a round trip to the guide. Reloading clears them.

## Design judgment

**Keep the working example visible beside the controls.** A reader can watch the effects of a change before deciding to take the code. On narrow screens, links between settings and the preview shorten the trip. The code is generated from the controls. This experiment supports copying a Svelte example, with the document palette shown as a setup instruction. The Expression provider requires the development build.

**Consumer becoming creator** leads. Readers take a passage they understand and choose how their own readers will encounter it. **Art and love** keeps the work intact. **Archetype and authenticity** gives the writer and shift team different reasons to read. **Possibility and commitment** separates trying a setting from copying it. **Belonging and voice** respects system reduced motion. **Comparison and self-worth** keeps the text constant so people can judge each presentation.

Manuscript leads while comparing the same passage. Threshold leads when a reader chooses whether to offer a dialog. Exchange leads when the status explains that only inline reading remains. The snippet updates alongside the result.

Continuity follows the lower edge with a point. Composition closes a frame. Dialogue answers from the other edge. Narration traces a line. Each choice also has a static treatment when motion is off.

## Evidence and limits

Run `node design/home/playground.mjs`. The Chromium exercise checks all 24 Expression and palette pairs, one width per palette, with the same component mounted. It checks the cue names, generated Svelte syntax, clipboard text, system motion preference, reset and return from the guide. Run `learning.mjs`, `discover.mjs` and `check.mjs` from this folder for the earlier studies.

This study covers Excerpt only. Compiling a snippet checks syntax. A fresh application integrating the development build is a separate test for the complete journey.
