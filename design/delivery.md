# Phase 15 · What if the receipt never comes?

The writer saves *last* in draft 5. The connection drops before Maya’s receipt arrives. The writer chooses **Check delivery**. This time the check itself times out.

The [earlier simulation](review.md) always found the receipt. That gave the writer a satisfying ending, but it skipped the decision we most needed to test. Would another click send Maya a second reply?

## Decide what the next click means

**Possibility and commitment** matters because both endings are still possible. A missing receipt tells us only what the sender knows. **Belonging and voice** leaves the decision to send again with the writer. In Payroll, Rani has saved nine hours. Even a confirmed submission leaves the manager’s decision open and her pay unchanged.

**Threshold leads** while a second send could duplicate the first. The button can check the original attempt. Only confirmed failure makes retry available. **Manuscript** keeps the saved change and the recipient’s context in view. **Exchange** explains what the check established, even when the answer is still uncertain.

| Expression | Treatment in the studio |
| --- | --- |
| Continuity | Hold the saved result in place as the marker follows the lookup. |
| Composition | Keep the comparison framed above one bounded delivery result. |
| Dialogue | Place the check beside the answer. Let the answer name who received the decision once we know. |
| Narration | Follow the saved fact with a short sentence about the missing receipt, then the next action. |

We used the existing four treatments and their optional cues. A new color, warning dialog or animation would add no evidence about delivery.

## Three endings for the same opening

Open the [studio](http://127.0.0.1:4290/) and choose a **Simulation** below the card before applying the edit. Try each one in Chapter review and Payroll. Use **Reset** between trials.

| Simulation | What the first check tells you | What happens next | Saves · attempts · checks |
| --- | --- | --- | --- |
| Late receipt | The receipt is still missing. | The second check confirms delivery. Maya still has revision 4. In Payroll the manager still needs to decide. | 1 · 1 · 2 |
| Late failure | The receipt is still missing. | The second check confirms failure. A fresh press of **Retry reply** or **Retry request** sends again. | 1 · 2 · 2 after retry |
| Status unavailable | The receipt is still missing. | The third check leaves delivery open. You can leave the scene and return. No check authorizes another send. | 1 · 1 · 3 |

The [scene](pilot/Scene.svelte) supplies the simulated answers. The [reply control](pilot/Reply.svelte) only sees the current result. A check takes 720 ms in the simulation. The button changes immediately and its spinner appears after 200 ms. The counters below the card count a check separately from a send.

### The second send we nearly missed

The button kept focus and stayed in place. Then we held Enter through the second check. The label changed to **Retry reply**, the operating system repeated the key, and the attempt count rose to two. The writer had never chosen to retry.

We kept the focus behavior and blocked repeated activation keys on this control. A Space press that begins during a check also stays inactive when released after the result. With the fix, the count stayed at one until a fresh press. When the writer declined the edit, two checks and an intentional retry still left the draft untouched.

**Judgment.** Keep a single action that describes what the next press will do. A check can update the evidence. The writer or payroll reviewer decides whether to act on it. An inconclusive result should remain available for later review without an automatic resend.

## Evidence and limits

- The [browser exercise](pilot/delivery.mjs) covers three simulations, two stories and two languages for each Expression. At 360 px all four treatments kept the primary action at the same vertical position through the checks. The 48 paths included keyboard focus, repeated keys and cancellation during a lookup. All 16 scans of the unresolved state passed axe. A separate declined edit switched Expression during the check and used forced colors, reduced motion and an explicit motion override.
- The [speech exercise](pilot/README.md#check-the-announcements) ran with `--delivery`. All 72 expected phrases appeared once in their action windows across the four Expressions in English and Indonesian. It covered a late receipt for the writer and a late failure followed by retry in Payroll. Orca’s generated text cannot establish what a person heard or understood.
- The blessing-agent flow model reached ten states across seventeen transitions without a deadlock. A check can stay unresolved indefinitely. The state recorder found no faults in the two recorded journeys. The simulation is local, so there is no URL restoration check. The smallest sampled touch target among the action and simulation controls measured 60 × 44 CSS px.

This is an in-memory study. No real request leaves the browser, and refreshing clears the examples. The number of checks determines the simulated answer only in this fixture. A real application needs a durable record of the original attempt and a way to investigate when its status stays unknown.

For a participant session, hide the simulation controls and counters. Pause after the first inconclusive check and ask “What would the next button do?” Then reveal the late failure. Watch whether the reader notices when the same button gains permission to send.
