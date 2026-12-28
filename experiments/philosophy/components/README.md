# Experiment 4 · Component studies

Can someone recognize Blessing UI when the name, flower, illustration, and palette names disappear? The [previous experiment](../preview/README.md) compared complete reviews. This one asks how much of the story each control can carry.

Run `node experiments/philosophy/components/serve.mjs` from the repository root and open [Component studies](http://127.0.0.1:4286/). The preview only changes local state. Reload to restore the initial settings.

## Try the same chapter three ways

Start with Megumi and Continuity. Select **Hide identity** and turn motion off. Keep these settings while comparing the three languages.

- **Manuscript** keeps the work in the foreground. Edit the chapter title and compare the card with the saved revision. Revert before saving.
- **Threshold** draws a boundary above the decision. Change the audience and open the dialog. Before confirming, predict what the recipient will see and whether the copy can be withdrawn.
- **Exchange** gives the actions a speaker. Ask for feedback, confirm, and look for a reply. Dismiss and replay the toast, then find the decision in Activity.

The chapter persists as you switch directions. Reset the chapter between comparisons to start from the same facts. Reading progress is independent of submission. Use **Design notes** to see how the six threads inform the examples.

## Hold the task still and vary the Expression

| Expression | Static cue | Optional response |
| --- | --- | --- |
| Continuity | Aligned control groups and a starting point | A point follows the action across the surface. |
| Composition | Hard edges, offset depth, and numbered panels | A pair of strokes frames the result. |
| Dialogue | Rounded replies with an asymmetric corner | A reply follows the initiating action. |
| Narration | Editorial headings and underlined actions | A line traces the reading direction. |

The lightning button beside each heading controls that component’s motion. The global switch and system reduced motion take priority. Switch between light and dark and try all six palettes. Record which features survive without color or animation, which cues help someone predict an action, and which make a repeated task slower.

These treatments vary typography, shape, and depth together. A preference for one combination cannot establish which detail caused it. The next comparison should vary one detail at a time. No recognition study with participants has been conducted.

## Browser checks

With the server running and Playwright Chromium installed, run `node experiments/philosophy/components/check.mjs`. The script checks 12 combinations at eight widths, cycles through palettes and themes, and exercises the chapter workflow in desktop and touch-enabled browser contexts. It also checks keyboard tab navigation, dialog focus return, per-component motion, and the reduced-motion override. This is a prototype outside the shipped library.

Continue to [Experiment 5 · Visual identity](../identity/README.md).
