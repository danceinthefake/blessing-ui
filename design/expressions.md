# Four Expressions for one story

**Phase 11 · Part of the [design specification](README.md).** Use these rules for new components, blocks and documentation. The [Svelte examples](migration.md#set-the-expression) require the development build.

The writer has saved draft 5. Maya still has revision 4. The reply failed. Where does the writer look next?

An **Expression** determines how people follow the story through a component, a block or a page. First [choose the leading principle](README.md#choose-the-lead-for-each-moment). Here Exchange leads because the writer needs to know what reached Maya. That answer stays the same in every Expression.

Each Expression must work at rest. Preserve the facts, permissions, actions, reading order, keyboard behavior and outcomes. Use the creative references below to guide the design. Offer the four Expression names in the interface. A developer can choose Narration for a timesheet or Composition for a chapter.

## Continuity

**Anime influence.** A familiar point in the scene helps the viewer follow a change. Keep the subject in place as the state changes around it.

- **Component.** Keep the action label aligned with its previous position. Reserve space beside it for a status marker.
- **Block.** Keep draft 5 and Maya’s revision 4 in view. Update the delivery status along the same path to “Retry reply.”
- **Documentation.** Keep one live example in place as the reader moves from sending to failure to recovery.
- **Optional motion.** Move one point along the path to the changed status. At rest, keep the current position visible.

In a narrow payroll row, keep the date and hours fixed while the status changes. If the row wraps, keep the status with its date.

## Composition

**Manga influence.** The boundary between two panels invites comparison. Give related facts separate frames in a clear reading order.

- **Component.** Align the action label and its status in distinct regions. Keep one target for one action.
- **Block.** Frame the saved draft and Maya’s copy together. Frame the failed delivery and “Retry reply” next to them.
- **Documentation.** Pair the triggering action with the resulting example. Put the result below the action on narrow screens.
- **Optional motion.** Draw the edges inward around the changed result. Keep the text and target still.

In payroll, pair the reported hours with the correction. Keep their labels when the frames stack. Use a shared divider in dense rows.

## Dialogue

**Visual novel influence.** A reply makes sense when we know which request it answers. Put the source, request, and response in sequence.

- **Component.** Place the response next to its prompt. Associate the failure message with “Retry reply” for assistive technology.
- **Block.** Identify Maya’s suggestion. Follow the writer’s decision with the delivery status and the available response.
- **Documentation.** Ask “Did Maya get the reply?” Let the example answer before the reader tries recovery.
- **Optional motion.** Emphasize the action first and the response second. Show both messages immediately.

In payroll, identify who must approve the correction. For a private preference, pair the setting with its result. Use a speaker name only for a real participant.

## Narration

**Light novel influence.** A sentence can connect an event to its consequence. Give the reader a clear path from the subject to the next action.

- **Component.** Put a short status before the action in the reading flow. Keep the button label brief.
- **Block.** “You saved private draft 5. Maya still has revision 4. Your reply failed.” Follow with “Retry reply.”
- **Documentation.** Start with the writer’s problem. Place the example where the reader needs to see the consequence.
- **Optional motion.** Trace a line under the changed phrase in the reading direction. Keep it distinct from a link or focus indicator.

In payroll, keep numbers in columns. Use the sentence “The correction awaits approval” only after the request arrives.

## Apply one Expression at a time

Resolve the nearest explicit choice along **application → section → component**. Any level can select any Expression. An omitted value inherits. The default is **Continuity** because a stable subject works on a reading page and in a compact row.

| Application | Section | Component | Result for this component |
| --- | --- | --- | --- |
| Narration | Inherit | Inherit | Narration |
| Narration | Composition | Inherit | Composition |
| Narration | Composition | Dialogue | Dialogue |
| Narration | Composition | Continuity | Continuity |

In the [inheritance study](home/inheritance.md), give the Diff component Dialogue inside a Composition section. Its sibling reply button keeps Composition. Clear the Diff override to restore Composition. Clear the section override to restore Narration on both. A sibling outside the section keeps Narration throughout.

Use `provideExpression` to set defaults for a subtree. A component’s `expression` input changes its own treatment. Only a provider changes what independent children inherit. A copyable block can supply that section boundary. See the [Svelte resolver](../packages/svelte/src/runes/useExpression.svelte.ts).

Resolve palette, mood and animation independently. Keep the same interactive DOM nodes, draft, selection, focus, active request and result when any appearance choice changes. Preserve the originating scope on overlays. When a layout change pushes the focused element off screen, [bring it back into view](home/expressions.md#what-broke) without moving focus away from the person’s current control.

### Give each decision one frame

When a block already groups a decision, let the embedded component express its role through the status, spacing, type and actions. A second outline or accent strip around the same decision makes it look like another step. Keep the visible boundaries of inputs, focus indicators and separate decisions.

In [Bayu’s review](home/accessibility.md#one-frame-for-one-decision), one reviewer has one decision. Show its status once. A multi-step workflow still needs its step history, and a group still needs individual decisions. Check both the standalone and embedded versions, including a local Expression override.

## Control the animation

Resolve `expressionMotion` along the same chain, independently of `expression`. Omit it to inherit. The default is enabled. A local `false` stops the cue. A local `true` can restore a cue disabled by the section. **System reduced motion always wins.** Keep essential feedback available in every case.

In the [reading study](home/motion.md), the Continuity marker takes 140 ms. Composition closes two edges in 240 ms. Dialogue gives the prompt and response 120 ms each. Narration traces the phrase in 240 ms. Treat these durations as starting points. Keep the cue specific to the Expression even when a component needs a shorter duration.

Update the accessible state before movement starts. Interrupt earlier movement when the person reverses an action, changes Expression or disables motion. Never use animation completion to submit, announce success or move focus. If a small control relies on the surrounding block for the cue, identify the part that carries it in the review.

## Acceptance tests

Run each test in all four Expressions. Record the expected and observed results separately.

| Test | Expected result |
| --- | --- |
| Hide artwork, remove color cues, and disable movement. | The block retains its anchor, paired frames, exchange, or reading sequence. The person can still identify the result and next action. |
| Accept an edit. Fail the first reply. Change Expression and retry. | One local edit, two reply attempts. Maya receives only the decision. |
| Decline the edit through the same interruption. | Zero local edits, two reply attempts. The draft stays private. |
| Lose the receipt after delivery. | The person can look up the original request without sending it again when the service supports lookup. |
| Change a section during a pending request. Clear each override. | Inheriting children follow the section. Explicit choices remain until cleared. No request restarts. |
| Compare an embedded single-reviewer decision with standalone and multi-step uses. | The embedded decision has one frame and one pending status. Other uses retain the relevant reviewers and history. |
| Inspect the API while recovery is pending. Try Escape and the explicit return action separately. | Escape focuses the inspector trigger. Return focuses the unfinished action. Neither sends another request. |
| Turn motion off for the section and on for one component. Clear the local override. | With normal system motion, only that component moves. Clearing its choice stops the cue without changing its Expression. |
| Enable animation locally with system reduced motion active. Then test local disable with normal system motion. | Both paths show the complete static state immediately. |
| Undo a reversible action during movement. | Only the current result remains. No late announcement restores the previous result. |
| Use a keyboard and a screen reader through a failure and recovery. | Focus stays visible and follows reading order. Each new result has one announcement. |
| Try English and Indonesian at 260 and 460 px of available width. | Labels wrap without clipping, overlap, or changes in action order. |
| Try six palettes and three moods at narrow and wide widths. | All 72 combinations per width preserve meaning and meet the [contrast targets](README.md#color-and-mood). |

For payroll, replace the edit with an hours correction and the reply with an approval request. Count saved corrections separately from submission attempts. A retry must never apply the correction twice.
