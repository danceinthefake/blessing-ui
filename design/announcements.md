# Phase 14 · Did Maya get my reply?

The writer adds *last* to the sentence and presses **Apply and reply**. The screen says the draft saved and the reply failed. In our first keyboard run, Orca announced the saved edit three times. It skipped the sentence that explained why the button now said **Retry reply**.

Imagine hearing that sequence. Is there a risk of sending the same message twice?

Open [Chapter review in the studio](http://127.0.0.1:4290/) and try again. The two events now get a sentence each.

> Edit saved to private draft 5.
> Maya did not receive your reply.

Press **Retry reply**. Orca reports that Maya received the decision and still has revision 4. The counters show one save and two attempts. They explain why the second attempt was safe.

**Judgment.** Keep the same account of what happened across Continuity, Composition, Dialogue and Narration. Each Expression can frame the moment differently. A change of Expression gives us no new evidence about delivery, so it should stay quiet.

## Which part should speak?

**Told like a Story** gives the reader the facts in the order they need them. **For Everyone** puts that rule to a second test. Rani saved nine hours locally. The manager has yet to receive the request. Even after a successful retry, Rani’s pay stays unchanged until a separate decision.

Two threads explain the distinction. **Possibility and commitment** asks which action has actually taken effect. **Belonging and voice** asks whose choice comes next. When the writer needs to know what happened, Exchange leads. Manuscript keeps the version and the saved work available for rereading. Threshold limits the next action to the failed delivery.

| Moment | What we found | Decision and reason |
| --- | --- | --- |
| [Chapter and payroll](pilot/Scene.svelte) | The alert included both persistent context and a changing result. Orca sometimes repeated the context and missed the failure. | Give the changing sentence its own status. Keep the full alert as the button description for anyone returning to the task. The first send reports the save. Retry reports delivery without claiming another save. |
| [Correction](pilot/Correction.svelte) | Focus explained the range error and the private preview. Returning from the API reference could leave the reader at the reference button. | Let focus carry the result. Return to the preview, the first invalid input or the hours field, in that order. A private note stays out of the preview announcement. |
| [Handoff](pilot/Handoff.svelte) | The confirmation repeated. The receipt appeared twice inside one speech entry. | Use a regular dialog for the routine confirmation. Focus the named receipt region and associate the result as its description. Keep approval pending until someone actually approves. |
| [Records](pilot/Records.svelte) | Selecting May 17 produced “checked.” The reader still needed to know which shift differed. | Let the checkbox speak first. Follow with one comparison that gives the count, hours and date to check with Rina. Clearing the exception replaces the instruction with “On schedule.” |
| [Project recovery](../apps/docs/blocks/states/index.svelte) | The waiting message could disappear during the focus move. Switching previews could produce only “pressed.” | Keep one status outside the busy list. Report the wait and the returned count. Switching to Empty cancels the pending response and its announcement. |

**Timing is local to these examples.** The table and project block update visibly right away. They wait 350 ms before filling a persistent status so that focus or a control state can speak first. A newer choice cancels the earlier message. The project skeleton still starts at 200 ms and the simulated response still arrives after 900 ms. Treat the speech delay as a value to test with readers on other setups.

## What we can verify

**All 192 phrase checks passed.** The [keyboard exercise](pilot/announcements.mjs) ran with Orca 51.2 and Chrome for Testing 161.0.8219.4 on Linux with reduced motion. We tried all four Expressions in English and Indonesian. Each of those eight runs checked 24 expected phrases across six scenarios. Each phrase appeared exactly once during its action, counting repeats within a single speech entry.

| Scenario | Phrases per run | Additional checks |
| --- | ---: | --- |
| Chapter review and Payroll | 6 | A failed send has no receipt. Retry skips the saved fact. Changing Expression after delivery repeats none of those facts. |
| Correction | 4 | The unchecked box receives focus. The sample private note stays out of the preview output. |
| Handoff | 3 | Confirmation names the audience and privacy boundary. The receipt leaves approval open. |
| Records | 6 | After removing May 17 the old instruction disappears. |
| Block | 5 | An immediate switch to Empty suppresses the outstanding loading and loaded messages. |

The [studio instructions](pilot/README.md#check-the-announcements) explain how to repeat the exercise. The blessing-agent state audit found no faults across the recorded correction, reference dialogs, handoff, selection and reload. The correction flow model had seven reachable states and no deadlocks across fourteen transitions. The smallest measured touch target in the desktop correction form was 89 × 44 CSS px. The ergonomics check passed with six scenario choices and three fields per group.

## Where a reader still needs a say

Orca identified the required checkbox as unchecked and invalid. It read the label about checking the hours against the shift. It skipped the longer instruction below the box in our focused English run. The [form check](pilot/forms.mjs) confirms that the focused checkbox still points to that instruction after a return from the API reference. Ask someone what they would do next before explaining the checkbox.

The isolated desktop had no Speech Dispatcher. We checked the text Orca generated and could not verify audio playback, pronunciation or interruptions. Other browser and screen reader pairs, reader understanding and the rest of the component inventory remain open.

For the next participant session, pause after the first failure. Ask “What did Maya receive?” Repeat with payroll and ask “What changed in Rani’s pay?” Then let the participant retry. Their answers will tell us whether the sequence makes the next choice clear.
