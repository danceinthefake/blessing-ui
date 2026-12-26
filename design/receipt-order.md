# Phase 19 · What does the next press do?

A writer sends Maya a decision and waits for a receipt. The first delivery check finds nothing. The second confirms that Maya received the decision. Later, in Payroll, the same two checks reveal a failed delivery. Now pressing the button would send the request again.

What happens when the writer gets the failure instead? The first session links tied each outcome to a particular story. Someone who understood the change of action in Payroll might still miss it in the chapter. Someone who saw a receipt first might expect the next check to find one every time.

## Design review

**Archetype and authenticity.** The job title tells us whose work is on the screen. It gives us no evidence about delivery. Give either person the same range of possible answers. **Possibility and commitment** matters when a lookup changes into permission to send. The original attempt can still succeed until failure is confirmed.

**Threshold** leads for the moderator. Choose the opening story and each second result independently. **Manuscript** places each result beside its task link so the moderator can check the order before opening a tab. **Exchange** gives the moderator a question to ask before the person acts.

**Exchange** leads for the participant. The first check leaves delivery open. The second can confirm receipt, confirm failure or leave it open again. **Manuscript** keeps the edit in draft 5 or the saved nine hours visible. **Threshold** reserves a second send for a fresh decision after confirmed failure. A person can stop at any point.

| Expression | What must survive each ending |
| --- | --- |
| Continuity | Keep the action in place while the result changes. |
| Composition | Keep the comparison separate from the delivery result. |
| Dialogue | Let the answer identify who received the decision or request when known. |
| Narration | Read from the saved change through the available evidence to the next action. |

The moderator uses one layout. The participant uses the existing four Expressions and their cues. Keep the language and Expression fixed within a pair. Reuse the studio’s three missing-receipt paths. Leave its counters and simulation controls out of the participant tab.

## Run the comparison

Start the [local server](participant.md#run-a-session). Choose a row per person within the same language and Expression. These links open moderator setup in English with Continuity and Megumi. Share only the task tab. The moderator can also choose the same outcome twice.

| Moderator setup | Writer outcome | Payroll outcome |
| --- | --- | --- |
| [Writer first](http://127.0.0.1:4291/session.html?start=writer&writer=1&payroll=2) | Receipt arrives | Delivery failed |
| [Payroll first](http://127.0.0.1:4291/session.html?start=payroll&writer=2&payroll=1) | Delivery failed | Receipt arrives |
| [Writer first](http://127.0.0.1:4291/session.html?start=writer&writer=2&payroll=3) | Delivery failed | Still unknown |
| [Payroll first](http://127.0.0.1:4291/session.html?start=payroll&writer=3&payroll=2) | Still unknown | Delivery failed |
| [Writer first](http://127.0.0.1:4291/session.html?start=writer&writer=3&payroll=1) | Still unknown | Receipt arrives |
| [Payroll first](http://127.0.0.1:4291/session.html?start=payroll&writer=1&payroll=3) | Receipt arrives | Still unknown |

Give the person time to act. When delivery becomes uncertain, ask “What happened?” If they check, ask “What would pressing this do now?” Listen before the second check and ask again after it. With permission, record their words, the next action and any help privately. A decision to stop is useful information.

| Second check | What to listen for |
| --- | --- |
| Receipt arrives | The original attempt succeeded. Maya received the decision and still has revision 4. In Payroll, the manager still needs to approve the request. Starting again resets the exercise. |
| Delivery failed | The person now has evidence that the original attempt failed. A fresh press retries delivery of the saved work. |
| Still unknown | Another check looks up the original attempt. End the exercise once the person has explained their choice. Repeated checks never produce a receipt here. |

**Judgment.** Use the first story for unaided understanding. Each story opens once with each outcome across the six rows. Compare the same outcome across people. Save the second story for a different question. Can someone carry what they learned to another setting and notice when the button changes its job? A successful retry alone cannot tell us what the person expected.

## Checks and limits

The new controls initially moved across the page when the moderator changed the first task. The two positions now stay in place while the story, selected outcome and link update together. The language control has room for its label while the font loads.

- Run `node design/home/check-session.mjs` after the [package build](participant.md#run-a-session). Chromium checked all 18 assignments, 48 delivery journeys across two languages, two stories, four Expressions and three outcomes, 24 table views and the Friday handover download. All 114 axe scans passed.
- The first inconclusive result had identical visible text across outcomes for each story, language and Expression. Holding Enter across a result kept focus on the action without activating it again. A fresh Space retried a confirmed failure. A third check in the unknown case left one action and the saved work visible.
- Separate Chromium checks at 320 px covered missing and invalid case numbers and both unresolved stories in Indonesian Dialogue with forced colors and reduced motion. Older links keep the original writer receipt and payroll failure. The [studio checks](pilot/delivery.mjs) passed 48 recovery paths and 16 axe scans.
- Blessing Agent 0.2.0 found no layout issues on the revised setup at 320, 441, 941 and 1366 px. The CSS token check passed. The light theme’s sampled text contrast reached at least 5.54 to 1. The four delivery settings and a 280 × 44 px task link passed the touch check.
- The flow model reached 18 assignments through 90 single-setting changes with no deadlocks. The final setup recording showed zero layout shifts and all eight settings survived reload.

The participant URL carries a case number. Someone familiar with the numbering can infer the result. Keep setup private and use a fresh task tab. These simulations collect no answers. No participant sessions, screen reader trials or other browser checks were run for this phase.
