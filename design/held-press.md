# Phase 21 · A press that outlives the action

The writer is waiting for Maya’s receipt. A finger lands on **Checking…**. Before it lifts, the answer arrives and the button reads **Retry reply**. Did the writer choose to send a second reply?

In Payroll the same gesture could resubmit Rani’s nine hours. The [keyboard study](delivery.md) protected a held Enter or Space. Here we follow a mouse press and a touch across the same change of meaning.

## What the control owes the reader

**Possibility and commitment** separates learning that delivery failed from choosing to send again. **Belonging and voice** gives that choice to the person who owns the work. **Threshold** leads at the button. A press that begins while the action is unavailable must end without acting. **Exchange** shows the result as soon as it arrives. **Manuscript** keeps the saved draft or hours in view.

The shared button knows when it is busy. The scene supplies the recipient, saved work and delivery result. The developer should be able to change a busy button back to an available action without adding a timer or a confirmation dialog.

| Expression | What to preserve through release |
| --- | --- |
| Continuity | The marker reaches the result and stays there. |
| Composition | The framed result remains beside the comparison. |
| Dialogue | The answer stays visible while the next turn belongs to the reader. |
| Narration | The delivery sentence follows the saved fact and remains available to read. |

## Expected behavior

The second check can find a receipt, confirm failure or leave the status open. Releasing the held press must leave that answer in place. Only a fresh press may start over, retry delivery or check again. A retry should send the saved work once more without repeating the edit.

## What happened

Before the change, Chromium with a mouse or emulated touch and Firefox with a mouse all reproduced the same mistake in the writer task. The press began during **Checking…**. The browser delivered a click to **Retry reply** when the pointer lifted. The scene went straight back to sending. The writer could miss the failure entirely.

**Judgment. Keep the result visible and require a fresh press.** The button already knows whether an action is available when a press starts. Waiting a little longer to show **Retry reply** would still let a long press cross the boundary. Asking for confirmation every time would slow down people who had already decided to retry.

[BlessButton](../packages/svelte/src/components/BlessButton.svelte) now remembers a press that starts while loading or disabled. It prevents the resulting click from running the action or following a link, even if the button is available again. A new press can act immediately. Keyboard and programmatic clicks with zero detail remain independent. The [reply control](pilot/Reply.svelte) still handles held keys.

| Second check | After lifting the pointer | After a fresh press |
| --- | --- | --- |
| Delivery confirmed | The receipt stays visible. | Start again returns to the original review. |
| Delivery failed | The saved work and the failure stay visible. | Retry goes straight to sending and then shows the receipt. |
| Still unknown | The unanswered check stays visible. | Another lookup runs and the status stays open. |

## Try the interruption

Open [the writer’s reply](http://127.0.0.1:4291/session.html?task=writer&case=2) or [Rani’s request in Indonesian](http://127.0.0.1:4291/session.html?task=payroll&lang=id&expression=dialogue&case=2). Apply the edit, check delivery, then check again. During that second check, press and hold the busy button until its label changes. Release. The failure should remain until you choose to retry. Change `case=2` to `case=1` for a late receipt or `case=3` for another unanswered check.

## Checks and limits

- The [browser exercise](home/check-held-press.mjs) presses 450 ms into the simulated 720 ms lookup. It requires a trusted click on the same button and checks that the browser default was prevented. It then verifies the next deliberate press and its outcome. All 144 paths passed across two stories, English and Indonesian, four Expressions and three endings. Chromium and Firefox used a mouse at 1280 px. Chromium also used emulated touch with reduced motion at 360 px.
- [Component tests](../packages/svelte/src/components/primitives.test.ts) cover buttons and links, a keyboard-style click during a held touch, a second input device, cancellation and clicks without pointer IDs. The [delivery exercise](pilot/delivery.mjs) checked the saved edit and attempt counts separately in 48 keyboard paths. It passed 16 axe scans. The [participant exercise](home/check-session.mjs) passed 114 scans.
- Blessing Agent 0.2.0 found no CSS token, sampled layout or recorded state faults. We inspected the English writer at 1366 px and Indonesian Payroll at 320 px. The smallest sampled primary action measured 102 × 44 CSS px. The touch check passed. The model reached ten states across ten transitions with no dead ends. The recorder did not identify the brief loading state, so the browser exercise verifies that transition directly.

Run `node design/home/check-held-press.mjs` for Chromium and repeat with `--firefox` for Playwright Firefox. The preview uses local simulations and the default palette. Physical touchscreens, Waterfox, other palettes and moods, and how people interpret the change still need observation. A service handling real submissions also needs its own duplicate protection.
