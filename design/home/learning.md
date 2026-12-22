# Experiment 8.3 · Learning through a decision

Maya sent a chapter. You have one stop left. Why did the train wait? The [Excerpt guide](http://127.0.0.1:4291/#excerpt) lets a reader answer that question before learning the name of a prop. Start the local preview with `node design/home/serve.mjs`.

## The lesson

1. Expand the chapter and watch `open` change. Open the reader. Press Escape. The chapter remains expanded.
2. Switch to **Shift handover** and find who will call the courier. Open the reader directly. Closing it leaves the short preview intact.
3. Compare the code for the two passages. The text changes. The binding stays the same.

**Judgment.** Lead with a decision that reveals a component boundary. Someone reading the prop name `open` could reasonably expect it to open the dialog. Seeing the value stay false while the reader works makes the distinction concrete. Keep the code and reference close enough for an experienced developer to skip the exercise.

## Design review

**Consumer becoming creator** leads. The reader tries an interaction, follows the state change, then takes the code into a project. **Art and love** keeps the passage intact. **Belonging and voice** leaves the reading mode to the reader. **Possibility and commitment** separates the temporary dialog from the inline choice. **Archetype and authenticity** gives the shift team its own question. **Comparison and self-worth** invites readers to compare outcomes without scoring their answer.

| Moment | Lead | Supporting decisions |
| --- | --- | --- |
| Recognize the passage | Manuscript keeps the title and context together. | Threshold offers two ways to continue. Exchange explains how to return. |
| Read further | Threshold gives expansion and focused reading separate controls. | Manuscript keeps the same words. Exchange reports the inline state. |
| Return to the page | Exchange restores focus to the opener. | Manuscript retains the passage. Threshold leaves the earlier choice reversible. |

Continuity keeps the reading path steady. Composition emphasizes the passage and frames the dialog. Dialogue gives the response a leading edge. Narration uses the reading face. The examples share the selected Expression and keep their own expansion state. The copied snippets omit the development-only Expression controls.

## Evidence and limits

Run `node design/home/learning.mjs` to exercise catalog navigation, both reading paths, keyboard focus, clipboard text, Svelte compilation and 24 automated accessibility scans across the six palettes. Run `node design/home/discover.mjs` and `node design/home/check.mjs` for the catalog and homepage.

This is a local guide for one component. The published site is unchanged. Browser checks establish behavior. To evaluate learning, ask readers to predict what closing the dialog will do before they try the second passage.
