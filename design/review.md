# Phase 13 · Review a change

The writer adds *last*. Now the character has missed her only train home. The writer saves draft 5, but Maya never gets the reply. What would a second click change?

[Try Chapter review](http://127.0.0.1:4290/) in the [Expression studio](pilot/README.md). In Payroll, Rani worked an extra hour. Saving nine hours, submitting the correction and getting paid are three different events. The same components must explain both interruptions.

## Batch 1 · Decide what matters

[Google Docs](https://support.google.com/docs/answer/6033474?hl=en) and [Word](https://support.microsoft.com/en-us/word/accept-or-reject-tracked-changes-in-word) let a reviewer judge one change in context. Here the author also needs to know who receives the decision. Keep one comparison, one set of choices and one report of the result.

| Question and thread | Lead and reason | How the other principles help |
| --- | --- | --- |
| What would change? Art and love | Manuscript leads on Card. Keep the original and proposed words or hours together so the person can judge the change. | Exchange names the person asking. Threshold puts the decision after the comparison. |
| What will I send? Belonging and voice | Threshold leads on Button. Give the author control over the answer and keep the draft private. | Manuscript supplies the audience and deadline. Exchange confirms work is underway immediately and prevents a second activation. |
| What made it through? Possibility and commitment | Exchange leads on Alert. A saved change cannot prove delivery. Put the saved fact next to the result. | Manuscript retains the comparison. Threshold offers a retry only on known failure and a lookup when the receipt is missing. |

## Keep the same promise in four Expressions

| Expression | Card | Button | Alert |
| --- | --- | --- | --- |
| Continuity | Keep the proposal and receipt on one path. | Keep the rounded target in place. | Follow the result with a point. |
| Composition | Pair versions across a shared rule. Stack prose when narrow. | Frame the action with short corners. | Close the two edges around one result. |
| Dialogue | Set the request and answer on opposite sides. | Align the reply with the answer. | Let the two sides respond in sequence. |
| Narration | Read the sentences in order. Keep hours in columns. | Follow the paragraph with a short verb phrase. | Trace a line below the result. |

## Expected behavior

A successful edit or correction saves once and sends once. A failed save sends nothing. A failed delivery permits a second attempt without another save. Declining leaves the draft unchanged. A missing receipt permits a lookup without another send. Deferring does neither. Appearance changes must leave all of these outcomes intact.

Keep the pressed control available to the keyboard. Show pending text immediately. Reserve room for the spinner and reveal it only after 200 ms. The alert should give the result room to wrap without pushing the action out of reach.

## What changed and why

**Card keeps the evidence together.** Compare the two sentences, or read June 16 across one row. The adjacent shifts had identical hours and no bearing on this decision. Keep the [multiple-correction layout](home/reconcile.md) for cases where more than one shift changes. The shared Card now clips the artwork to its top corners and draws the Composition divider only when media precedes the body. The studio is trying 16 px corners without a shadow. The shared radius stays at 14 px.

**Button names the work.** The old delay stopped the spinner turning for 200 ms, but the ring appeared immediately. The shared Button now reserves the space as soon as work starts and keeps the ring hidden for that interval. A longer wait reveals a static ring under reduced motion. Saving and sending have distinct labels. The studio serves the opening component styles with the page so the first action has its shape before hydration.

**Alert explains what survived.** A pending action already says what is happening. The alert keeps the saved fact and names the person who still needs to act. The shared Alert lets the author choose title casing and gives wrapped text normal line spacing. The studio reserves enough lines for the result. A missing receipt used to push the action down a line at 360 px. “Delivery unknown” beside **Check delivery** gives the reader one instruction.

## Observed results

At 360 px, each Expression took the same paths in [Chapter review and Payroll](pilot/review.mjs). Repeated Enter presses during saving and sending left the totals unchanged.

| Interruption | What happened | Final saves | Final attempts |
| --- | --- | ---: | ---: |
| None | Maya received the decision or the manager received a request for approval. | 1 | 1 |
| Save failed | Nothing went out. **Retry save** completed the original work. | 1 | 1 |
| Delivery failed | Only the reply or request was retried. | 1 | 2 |
| Receipt lost | **Check delivery** retrieved the result. | 1 | 1 |
| Declined edit, then failed delivery | The private draft stayed unchanged through retry. | 0 | 2 |
| Later | The original choice remained available on resume. | 0 | 0 |

Run `node design/pilot/review.mjs` for the 44 English paths. The check samples the spinner at 100 and 220 ms. It compares the action’s vertical position within the card as the operation progresses. A separate 360 px check in Indonesian also kept the action in place through failed delivery and missing receipts.

Run [the studio checks](pilot/README.md#reproduce-the-review) for keyboard recovery, both languages at 260 and 460 px and the 144 opening screens scanned with axe. Escape from **Pilot API reference** returns to its trigger. **Back to example** focuses the current Chapter or Payroll action. Neither path sends anything.

The layout audit passed eight captures, including a failed Chapter reply and a failed Payroll request. Across 66 sampled text and background pairs in the six palettes and three moods, the smallest contrast was 4.51:1 on the Megumi primary action. The lowest failed-delivery text contrast was 4.79:1 on the Utaha Composition surface in Golden Hour. Both clear 4.5:1 with little room for lighter text or a stronger tint.

**Judgment.** Keep the shared behavior and the two recovery actions. The saved fact and the action label together describe what a retry will repeat. Verify that interpretation with people before treating it as established. Ask which version Maya can read, whether Rani’s pay changed, and what the next click will do. Check spoken announcements with a screen reader. This batch covers Chromium and simulated requests held in memory. Reloading clears them.

[Phase 13.2](forms.md) goes back to the moment before a request exists. Rani worked nine hours, so why does her time sheet say 25?
