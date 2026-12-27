# Phase 20 · What did Bayu just check?

Rina took an hour off Wednesday and added one to Friday. Bayu tabs straight to the checkboxes. Can he tell which hours she changed, why she changed them and whether checking Friday finished his job?

## Design review

**Comparison and self-worth** asks us to make the correction understandable on its own. Rina has already explained why she stayed late. Bayu needs the original and revised hours alongside her account. **Possibility and commitment** asks us to say which decision still belongs to Bayu. Marking an explanation as read leaves approval open.

**Manuscript** leads on focus. Carry the day, both values and Rina’s reason into the checkbox name, even when layout A puts the checkbox below the total. **Threshold** keeps a check reversible and local to that shift. **Exchange** leads after the final check. Tell Bayu what remains to do, and withdraw that result if he unchecks a reason.

| Expression | What the review must preserve |
| --- | --- |
| Continuity | Keep focus on the same reason as the panel narrows. |
| Composition | Keep the changed shift and its explanation together. |
| Dialogue | Let Rina’s account and Bayu’s outstanding decision have separate turns. |
| Narration | Follow the day from its original hours to the correction and the reason. |

Keep the two existing placements for this comparison. The four readings guide the review. They add no new selector or animation to the table. The same distinction matters to a writer. Checking a suggested edit and sending Maya a decision are separate actions.

## The missing decision

On the first pass, Orca gave Bayu “Wed −1 h” and Rina’s explanation about lunch. To find the original hours he had to go back to the cells. Friday was more consequential. After the final press, the page showed “All reasons checked. Approval pending.” Orca’s last word was “checked.”

We changed two things in the [review table](home/Reconcile.svelte).

1. Each checkbox shows the signed change and reason. Its accessible name always includes the day and adds “From 7 to 6 hours.” or “Dari 7 menjadi 6 jam.” before the explanation. That gives Bayu the direction of the change even if his speech settings skip the minus sign.
2. The participant sees the result immediately. The page waits 350 ms before updating the status for screen readers, giving the checkbox time to report its own state. Unchecking either reason clears the result and cancels any pending announcement. Checking it again starts a fresh turn.

## When to repeat the day

**B is the agreed default for multiple corrections.** Tuesday’s explanation stays under Tuesday’s hours at every width. The row supplies the day, so the checkbox can start with “+1 h”. Thursday follows the same pattern with “−1 h”. The [default review](http://127.0.0.1:4291/session.html?task=review&week=23) and moderator setup both open with B.

Keep A for comparison. When its reasons sit beside the hours, the row still supplies the day. When the reasons move below the total, show “Tue +1 h” and “Thu −1 h” so Bayu can match each explanation to its shift.

In wide A, Orca gave the day once as the row header and again in the checkbox name. We kept the day in the name because someone navigating by control alone needs it.

A now measures the available width before the first paint. At 320 px the original layout briefly showed the reasons in a column and then moved them below the table, shifting Thursday up 189 px. The repeat recording showed no such jump.

## Try the handoff

Open [Bayu’s second week in B](http://127.0.0.1:4291/session.html?task=review&layout=b&week=23) or [the first week in Indonesian in narrow A](http://127.0.0.1:4291/session.html?task=review&layout=a&week=16&limit=260&lang=id). Use Tab to reach a reason and Space to mark it. Repeat for the next reason.

In B, Tuesday goes from 7 to 8 hours for an early delivery. Thursday goes from 8 to 7 because the shop closed early. Both totals still read 22. After the last check, listen for “checked” followed by “All reasons checked. Approval pending.” Uncheck, then quickly check and uncheck again. The outstanding decision should only be announced again when both checks stay marked.

## Checks and limits

- All eight [Orca trials](home/check-review-speech.mjs) passed across both weeks in English and Indonesian, with A at 260 or 560 px and B at 360 px. Each focus produced the day with its signed change, both hours together and the explanation once. Each completed pair produced the pending decision once after the checkbox state. A rapid reversal produced no pending message. Completing the pair again produced one fresh message.
- Follow the [isolated desktop setup](pilot/README.md#check-the-announcements) and run `node design/home/check-review-speech.mjs` with the English Orca interface. Direct navigation sometimes left Orca tracking Chrome’s address bar. The script clicks the heading to establish document focus before Tab and Space. First entry by keyboard alone still needs observation.
- Run `node design/home/check-session.mjs` and `node design/home/check-reconcile.mjs` after the [package build](participant.md#run-a-session). Chromium checked visible days and accessible names before and after resizing. It passed 24 participant table views, 114 session axe scans and 36 more scans of the comparison. A separate Playwright Firefox 159 run passed all 24 table combinations for accessible hours, keyboard focus through resize, overflow, undo and reload. Waterfox was not tested.
- Blessing Agent 0.2.0 passed the CSS audit and the sampled layout and state checks for both placements at 320 and 1366 px in Indonesian. Sampled labels measured at least 129 px wide and 63 px tall. The two choices passed the touch check. The review model reached five states across eleven transitions with no dead ends.

The speech check reads Orca’s generated text in Chromium on Linux. Speech Dispatcher was unavailable. Pronunciation, audible interruptions and what a person understands remain open. Use the [participant prompts](participant.md#the-week-that-still-adds-up) before drawing conclusions about comprehension.
