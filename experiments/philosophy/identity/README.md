# Experiment 5 · Visual identity

Which details still feel like Blessing UI when the flower, character names and cover illustration disappear? [Experiment 4](../components/README.md) varied several details together. This study lets two versions of one chapter differ by a single choice.

From the repository root, run `node experiments/philosophy/identity/serve.mjs` and open [Visual identity](http://127.0.0.1:4287/).

## Compare the same moment

1. Start with Manuscript, Continuity and Megumi. Compare the soft and asymmetric corners. Hide identity and swap the cards. Does your preference follow the design?
2. Select B and copy A to B. Change one of geometry, typography, depth, color, iconography, signature or motion. The summary lists the differences. Try the signature without a decorative cue as a control.
3. Bookmark or advance either card. Both reflect the same decision. Replay motion to compare timing without changing pages. System reduced motion disables playback.
4. Keep the variation fixed and change the shared language, Expression, palette or theme. Use the study guide to connect the comparison to the six threads. Record what helps you read, predict the next action, and recognize your place.
5. Save a named pair. Open Saved to restore or remove it. Saves include both treatments, language, Expression, palette and theme in local browser storage on this origin. Bookmark, page and identity visibility belong to the session.

On narrow screens the cards stack. Open Adjust to edit a side and close it to see the result. Swap to bring the other version to the top.

## Limits

This local prototype tests a reading card. Preference here may differ in a dense payroll table or a family calendar. The shared controls allow comparisons across all three languages and four Expressions. They do not establish which combination people recognize best.

With the server running and Playwright Chromium installed, run `node experiments/philosophy/identity/check.mjs`. The check cycles through 12 language and Expression combinations at nine widths, samples palette and treatment options, and exercises edits, linked interactions, save and restore, removal, and reduced motion.
