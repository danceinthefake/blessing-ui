# Experiment 2 · Three ways to tell the same story

The writer has one minute before a meeting. Did chapter 4 reach the editor? A correction is waiting, and there is a newer draft on the writer’s device. What should catch their eye first?

- **The manuscript** begins with the work. Which words would change?
- **The threshold** begins with the decision. What will happen if I accept?
- **The exchange** begins with the people. Who is waiting for me?

These are competing proposals for the whole library. Each uses all [six threads](../../apps/docs/design/index.md) and supports all four [Expressions](../../apps/docs/design/brand.md). The names are working titles for this comparison. They add no theme, package option, or fifth Expression.

## Hold the facts still

Use one fictional case for all three designs. The system can look up a submission by its request ID. The first response was lost. A status check finds one receipt for revision 4. Maya has already started reviewing it, so withdrawal has closed. Revision 5 is a private local draft. Maya suggests changing “The train left at six” to “The last train left at six.” Revision 5 still contains the original sentence.

The writer can accept, decline, or defer the suggestion. Accepting changes the private draft. Sending a new revision is a separate decision. Nobody should have to send the chapter again to discover which version arrived.

Applying or declining sends the decision to Maya. Deferring stays private. Show this policy beside the actions in every version. The excerpts below show only the opening of each design.

Every proposal must tell the writer what Maya has, what is private, and what each action affects. They differ in the order and form in which those answers appear. The labels below are example interface copy.

## How the rules combine

The codes refer to the alternatives in [Experiment 1](README.md). Read down one column for a whole language, or across a row to see how the same philosophy can lead to different forms. Each cell picks the rule that organizes the experience. All three still protect privacy, show uncertainty, and support recovery.

| Thread | The manuscript | The threshold | The exchange |
| --- | --- | --- | --- |
| Art and love | **1A** Attach care to the exact passage under review. | **1B** Show what the writer gets to keep alongside what changes. | **1C** Keep the person responsible visible through a handover. |
| Archetype and authenticity | **2A** Name the role beside the particular work. | **2B** Let the writer take the reader’s perspective and return. | **2C** Give a person their chosen name and show authority separately. |
| Possibility and commitment | **3B** Keep a record of the last confirmed revision. | **3A** Put the consequence before the decision. | **3C** When one route closes, show whom to approach next. |
| Consumer becoming creator | **4B** Read the edit in its surrounding paragraph. | **4A** Let a reader try a change where the idea occurred. | **4C** Pass a proposal to a named recipient with its source revision. |
| Belonging and voice | **5B** Keep the original within reach until the writer decides. | **5A** Make the audience clear before anything crosses into shared work. | **5C** Return the decision to the contributor, respecting private notes. |
| Comparison and self-worth | **6A** Compare the writer’s own revisions. | **6B** Let someone try the editor’s technique in a private copy. | **6C** Connect a request for help to a particular skill. |

## A · The manuscript

**Start with the sentence.** A precise comment can feel less personal when its subject is clear. Keep the passage in place, put the proposed words beside it, and let the writer judge the difference in context. This combines the earlier study’s 3B, 5B, and 6A with a concrete object that all three can refer to.

> **Chapter 4 · Private draft 5**<br>
> Maya is reviewing revision 4.<br>
> Original — The train left at six.<br>
> Proposed — The **last** train left at six.<br>
> Apply to draft 5 · Decline · Decide later

**Visual language.** Give the work the widest column. A narrow margin carries revision numbers, comments, and small paired marks aligned with the affected lines. Use a reading face for content, tabular figures for versions, and compact sans labels for controls. Megumi pink picks out the active pair of marks. The words “Original” and “Proposed” remain when color disappears. On a narrow screen, move the note immediately after the passage.

**How it scales.** A field keeps its label and source value in place during editing. A review block expands a single difference inside the paragraph. A documentation page opens with the same working example, lets the reader change one word, then reveals the code responsible for the change. A read-only status has no comparison marks unless there is something to compare.

**Characteristic response.** Keep the original line still while the annotation opens. On acceptance, replace the comparison with “Applied to private draft 5.” Keep focus near the edited sentence. Reopening the history reveals the previous value.

**Risk.** Precision can become clutter. Remove the paired marks and ask someone to match three comments to their passages. If the labels do the job equally well, keep the margin for multi-change reviews only.

## B · The threshold

**Start with the consequence.** What the writer keeps is as important as what they change. A preview lets them inhabit the reader’s role while their private draft remains intact. Make the boundary between trying, applying, and sharing unmistakable.

> **What will Maya see?**<br>
> She’ll still see revision 4. Only your private draft 5 will change.<br>
> Preview — The **last** train left at six.<br>
> Show original · Apply to draft 5 · Decline · Decide later

**Visual language.** Use one strong horizontal division. Above it, show the current situation. Below it, group the proposed result with the action that makes it real. A short heading in display type asks the question. Plain text answers it. A small break in the divider aligns with the active action, with a Megumi accent at that point. On mobile the consequence and action stay together in normal reading order.

**How it scales.** A publish button carries a nearby audience label. A block previews the recipient’s view and preserves the writer’s place on return. The docs invite a reader to predict what Maya will see before trying the action. An ordinary reversible toggle uses its own state label and needs no extra question or confirmation.

**Characteristic response.** Let a private preview occupy the same space as the original. Applying the suggestion updates the current state and leaves “Send revision 5” as a distinct action. If review starts during a withdrawal, replace the unavailable action with an explanation and “Propose correction.”

**Risk.** Every action could start to feel momentous. Try three routine edits in a row. Remove the divider on the second and third. If people still recognize the moment they are about to share, reserve the stronger treatment for changes in audience or reversibility.

## C · The exchange

**Start with the reply.** Someone gave time to this work. The writer deserves to know what that person needs and how their response will travel back. Keep the request, the available reply, and its recipient together.

> **Maya · Reviewer for chapter 4**<br>
> Suggested on revision 4 — The **last** train left at six.<br>
> You decide whether to apply this to private draft 5.<br>
> Maya sees acceptance or decline. Deferring stays private.<br>
> Apply to draft 5 · Decline · Decide later

**Visual language.** A small nameplate opens a left-aligned group. A short vertical stroke connects the request to an indented reply. Use the same type size for both people and lighter text for time and scope. Put the Megumi accent on the open reply. When space is limited, remove the indent and retain the labels. A dense queue can use a single line per request.

**How it scales.** A status label names the next actor. A review block keeps the latest unanswered request first, with prior exchanges available on demand. The docs follow one suggestion from writer to reviewer and back, switching perspectives at the point where each person gains a decision. A local setting names its effect directly. Never invent a speaker for it.

**Characteristic response.** An acknowledgment replaces the open reply only when delivery is confirmed. If the private edit succeeds but notification fails, say “Draft updated. Maya hasn’t received your reply.” Offer “Retry reply” without applying the edit twice.

**Risk.** A conversation can bury the work. Collapse the exchange to its latest request. If people must open the history to find the affected sentence or current owner, restore those facts to the summary.

## What happens when the story breaks?

This is a desk review of the proposals. It reveals missing requirements before a visual prototype can make any one direction look persuasive.

| Interruption | The manuscript | The threshold | The exchange |
| --- | --- | --- | --- |
| Receipt is unknown | Keep the draft visible. Label the submitted copy “Receipt unconfirmed.” | Explain that sending again could duplicate the request. Offer “Check status.” | Attribute uncertainty to the service. Do not claim Maya has seen anything. |
| The local sentence changed since revision 4 | Compare the base, current, and proposed wording. | Pause application and preview the conflict. | Keep Maya’s suggestion attached to its original version. |
| The editor changes mid-review | Update the reviewer label while retaining the author of each note. | Show the new recipient before another reply leaves the draft. | Distinguish the outgoing reviewer from the person now responsible. |
| A person asks to decide later | Keep a pending annotation. | Return to the unchanged draft and preserve the choice. | Keep the request open without notifying Maya. |

**Finding.** A single “Saved” state is ambiguous in all three designs. A draft can be saved locally, a revision can be received, and an editor can be notified at different times. Keep those facts independent. A component reports only what its application knows. This is the first shared rule worth testing across all three languages.

## Keep Expression independent

The language determines what gets priority. Expression determines how the person experiences that priority. Hold the same sentence, actions, and disclosure policy across the twelve combinations.

| Expression and inspiration | Manuscript | Threshold | Exchange |
| --- | --- | --- | --- |
| Continuity · Anime | Follow the affected line into its updated state. | Follow a preview into the private draft. | Follow the request into its receipt. |
| Composition · Manga | Pair the source and proposed lines in adjoining frames. | Frame the current and possible outcomes in reading order. | Give the request and answer equal panels. |
| Dialogue · Visual novel | Anchor the speaker’s note to the line it concerns. | Pair “Who sees this?” with the answer and decision. | Let each named participant take a turn. |
| Narration · Light novel | Place the revision note in the reading flow. | Introduce the choice with one sentence about its consequence. | Summarize the handover in a dated sentence. |

Continuity follows a point, Composition closes a frame, Dialogue answers in sequence, and Narration traces the reading line. These optional motion ideas must leave a distinctive static composition. A component can disable its animation. Reduced motion takes priority. No essential text waits for a transition.

Start with Megumi pink. Check the same meanings with Utaha, Izumi, Michiru, Eriri, and Tomoya. Color never determines permissions, the audience, or whether a request succeeded. Preserve keyboard order, visible focus, accurate status announcements, and meaning without color or motion. Test compact layouts, long translations, zoom, dark and light surfaces, and touch before recommending any direction.

## For Everyone · change the setting

| Same underlying decision | Manuscript opens with | Threshold opens with | Exchange opens with |
| --- | --- | --- | --- |
| A staff member corrects a shift before payroll closes | Recorded hours beside corrected hours | Which pay period changes and when corrections close | The manager who must approve the correction |
| A family changes the date of a shared outing | The saved date beside the proposed date | Who will receive the new invitation | Who suggested the change and whose answer is missing |
| A person changes a private display setting | Current and sample text | A reversible preview | A direct statement of the effect, with no invented conversation |

The private setting is a deliberate challenge for C. The family calendar tests whether A can explain a change without a document. Repeated payroll corrections test whether B can keep a professional pace. Keep the anime influence in framing, type, and timing even when portraits and illustrations are absent.

## Experiment 3 · What to prototype first

Build three versions of one review, each with the same component, review block, and short documentation exercise. Start with Continuity, Megumi, and motion off so differences in emphasis are easy to see. Then make every Expression available on each version and repeat with motion enabled and reduced. Keep application → section → component inheritance consistent.

1. Hide the direction names. Rotate the order and use equivalent sentences to reduce learning effects.
2. Ask which version Maya received, what accepting will change, and who will be notified. Record the first answer before allowing any action.
3. Drop a response, introduce a stale suggestion, and ask the person to recover without losing work. Record wrong recipients, duplicate actions, lost focus, and unnecessary steps.
4. Repeat one payroll correction and one family date change. Ask what made the interface feel like Blessing UI with the mark hidden.

Any silent overwrite, unexpected disclosure, or unreachable action requires revision. Among the remaining designs, favor the one people can explain accurately across settings. Keep the strongest alternatives available until the evidence distinguishes them. No user trial or visual comparison has been run yet.

Continue to [Experiment 3 · Expression studio](preview/README.md).
