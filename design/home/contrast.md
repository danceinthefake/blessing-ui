# Experiment 9.9 · Can you see the second choice?

Bayu can approve Rina’s hours or return the correction. In Golden Hour, the label on **Return to Rina** was readable, but the outline almost disappeared into the panel. The writer’s **Decline and reply** button had the same problem.

## Judgment

Keep the two actions distinct. Use the field edge token for the secondary action in these previews. The outline stays visible in all three moods while the primary action keeps its filled shape.

Threshold leads because the reader needs to see both choices before committing. Manuscript keeps the revision and corrected hours readable. Exchange keeps the outcome visible when the controls change.

## Try the inspector

Run `node design/home/serve.mjs`. Open [Timesheet](http://127.0.0.1:4291/#timesheet) or [Chapter](http://127.0.0.1:4291/#chapter). Choose Golden Hour and Megumi. Expand **Inspect contrast** below **Expression inheritance**.

The inspector orders selected pairs by their ratio divided by the target. Tab into the example to include keyboard focus. Change the palette or Expression and follow the updated values. After a decision, the list follows the controls that remain. Structure only pauses the inspector because its grayscale filter changes the final appearance.

## Evidence

The original study covered Chapter and Timesheet review. Run `node design/home/check-contrast.mjs` for the [expanded check](expressions.md) including Rina’s submission. The three opening states at two panel widths (260 and 460 px), four Expressions, six palettes and three moods give 432 layouts. The test uses Chromium with reduced motion. It measures computed colors, composites solid background layers in sRGB and compares the resulting relative luminances. Text must reach 4.5:1. Control edges, filled button boundaries and keyboard outlines must reach 3:1.

| Secondary outline | Before | After |
| --- | ---: | ---: |
| Chapter | 1.48:1 | 3.59:1 |
| Timesheet | 1.33:1 | 3.59:1 |

All 288 original combinations passed the sampled checks after the change. The smallest text margin was white on the Megumi primary action at 4.51:1. The lowest sampled keyboard outline was 3.47:1 in Chapter with Izumi, Night and Dialogue. Both opening status messages reached at least 13.07:1. The 114 distinct measured pairs also passed the color vision separation check.

These checks cover selected solid surfaces and visible controls. They do not certify every state, browser, image, filter or accessibility feature. The study originally fixed only the preview. [Phase 12](../architecture.md#what-changed-for-the-reader) moved the outline into the development Button after checking standalone and embedded use. Version 0.16.0 remains unchanged.
