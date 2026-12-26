# Blessing UI design specification

Start with [the Phase 10 audit](home/audit.md) for the latest decisions and working previews. [The week still says 22 hours](REPORT.md) explains how Phases 8 and 9 led to those decisions and what to test with people next.

## Documentation and validation studies

Phase 8 uses **Story panels** for the documentation preview. Follow the experiments in order.

1. [Choose the homepage](home/README.md) and revisit the two alternatives.
2. [Find a component or block](home/discover.md) by name or task.
3. [Learn through a decision](home/learning.md) with Excerpt.
4. [Adjust a working example](home/playground.md) in the playground.
5. [Build a reading list](home/journey.md) from the same example.

Phase 9 begins with [checking Story panels across three moods](home/moods.md), from the homepage to the downloaded app.

[Experiment 9.2](home/reference.md) tests whether readers can inspect the Button API and return to a pending retry.

[Experiment 9.3](home/timesheet.md) follows an extra hour through review in a working Timesheet block.

[Experiment 9.4](home/chapter.md) tests how a writer recovers from a failed reply or a missing confirmation.

[Experiment 9.5](home/languages.md) compares English and Indonesian in both blocks at 260 and 460 px.

[Experiment 9.6](home/structure.md) compares the four Expressions without artwork, hue or movement.

[Experiment 9.7](home/inheritance.md) follows a pending reply through application, section and component Expression changes.

[Experiment 9.8](home/motion.md) compares four motion cues when a reader reverses a choice mid-animation.

[Experiment 9.9](home/contrast.md) measures text, action boundaries and keyboard focus in both blocks.

[Experiment 9.10](home/correction.md) follows a saved correction when submission fails or the receipt goes missing.

[Experiment 9.11](home/surfaces.md) compares corner radii, shadows and overflow in a reading card and a timesheet.

[Experiment 9.12](home/reconcile.md) selects **B** for multiple corrections. Each reason stays directly under its shift, even when the weekly total stays the same.

[Experiment 9.13](home/expressions.md) checks all four Expressions while Maya’s reply and Rina’s submission are in progress.

[Experiment 9.14](home/accessibility.md) follows the keyboard focus and Orca speech output through failure, retry and Bayu’s decision.

[Experiment 9.15](home/return.md) reopens a chapter and a shift handover after an interruption, then checks the downloaded apps against the copied examples.

## Shared design rules

The [rediscovery report](../experiments/philosophy/REPORT.md) explains the principles behind the Phase 4 specification below. Try the [Phase 6 Svelte pilot](pilot/README.md) and follow the [Phase 7 migration](migration.md) for current source support. Version 0.16.0 has no Expression setting.

Maya suggests one word. The writer accepts it. The draft saves, but Maya gets no reply. The writer sees “Retry reply.”

Those two words depend on the rest of the screen. Which draft changed? Who can see it? What happens if the writer presses the button again?

**Told like a Story** gives every component, block, and documentation page a purpose. Start with a reason to act. Show the result and what remains possible, even after an interruption.

**For Everyone** asks us to tell that story in another setting. A payroll clerk can save corrected hours and still owe a manager a request for approval. The clerk needs the hours and the deadline where the writer needs the sentence and the revision.

Read the [Story](../apps/docs/design/story.md) and [Brand](../apps/docs/design/brand.md) for the origin of these promises.

## From six threads to one design language

The [six threads](../DESIGN-LANGUAGE.md#the-six-threads) describe human tensions. Each row shows how one tension changes a design decision. The principle in that row leads only for that example.

| Thread | What the person needs and why | Principle and rule | Test the rule |
| --- | --- | --- | --- |
| Art and love | A criticism of the work can feel like a judgment of its author. Give the criticism a precise subject. | **Manuscript**. Attach the suggestion to the passage. Preserve the work when delivery fails. | Interrupt the reply. Can the writer still find the saved sentence? |
| Archetype and authenticity | A familiar title can hide a change in responsibility. People need to know who acts here. | **Exchange**. Scope a role to the task. Show actual permissions separately from a byline. | Give Maya different roles in two chapters. Can she act only where she has permission? |
| Possibility and commitment | A choice can close other paths. People need to know when that happens. | **Threshold**. Place the consequence beside the action. Distinguish intent from receipt. | Lose the receipt. Can the writer find out what happened without sending twice? |
| Consumer becoming creator | A reader who tries an edit needs to judge it in the original context. | **Manuscript**. Keep a route from the original to a preview and back. | Leave preview by keyboard. Does the draft retain the text, selection, and reading position? |
| Belonging and voice | Help can take a decision away from the person who owns it. Keep that person in control. | **Threshold**. Identify the audience. Let the writer accept, decline, or defer the suggestion. | Decline the edit. Does Maya receive only the decision while the chapter stays private? |
| Comparison and self-worth | A comparison can discourage someone unless they can see what to improve. | **Exchange**. Explain the difference and give a useful next step. Compare versions of the work. | Can the writer find the changed word and respond without a score or rank? |

## Choose the lead for each moment

Apply all three principles in the [design review](../DESIGN-LANGUAGE.md#design-review-process). Choose the lead from the question the person needs to answer first. The lead determines emphasis. It never changes permissions or adds a public setting.

| Moment | Lead and reason | How the other two help |
| --- | --- | --- |
| “What does ‘last’ change?” | **Manuscript** keeps the original sentence beside the proposal so the writer can judge the meaning. | Threshold identifies the choices. Exchange names Maya as the source. |
| “Will Maya see my draft?” | **Threshold** puts the disclosure beside “Apply and reply” while the writer can still choose. | Manuscript identifies private draft 5. Exchange names the recipient of the decision. |
| “Did she get my answer?” | **Exchange** separates the saved edit from delivery so the writer can recover safely. | Manuscript keeps revision 4 visible as Maya’s copy. Threshold limits the retry to the reply. |

A component can rely on its block for context. A button can say “Retry reply” when the block identifies the recipient and the failure. A receipt can end the story without another button.

## Specify the result before the appearance

The application supplies permissions, saved data, and delivery evidence. The block connects these facts. The control presents the available action. Documentation must demonstrate the same limits.

| Evidence | What the writer sees | What can happen next |
| --- | --- | --- |
| Preview only | The proposed sentence and the audience for the decision | Apply and reply, decline and reply, or defer |
| Local save in progress | “Saving draft…” | Prevent a second submission. Wait for the save result. |
| Local save failed | “Draft did not save. No reply sent.” Keep the edit available. | Correct the problem or try the save again. |
| Reply in progress | The decision and “Sending reply to Maya…” | Prevent a duplicate request. Keep the decision visible. |
| Delivery uncertain | “Delivery unknown.” | Look up the original request. If lookup is unavailable, explain how to find out if the reply arrived. |
| Delivery failed | “Maya did not receive your reply.” Keep the local result visible. | Retry only the reply after definitive failure. |
| Delivery receipt | “Maya received your decision.” Maya still has revision 4. | Return to the chapter. |

Acceptance requires a successful local save before delivery. Decline skips the edit. Deferral ends this visit without a reply. A timeout alone cannot establish failure. If a lookup gives no answer, keep the uncertainty visible.

For payroll, show the date, original hours, corrected hours, and approval deadline. After a successful submission, say “Awaiting manager approval.” A receipt for a request cannot establish a change in pay.

## Give the story a visual form

Use [one of four Expressions](expressions.md) to arrange the same facts. Keep the professional anime influence in the framing, timing, and response to a choice. The task must remain clear without artwork.

| Decision | Rule for the pilot | Why |
| --- | --- | --- |
| Identity and shape | Keep the flower and wordmark. Reserve the lean for framing details such as a speaker tag. Keep text and targets stable. | A recognizable silhouette can coexist with a column of aligned hours. |
| Layout and depth | Keep labels closer to their values than to the next group. Use space to group facts and elevation for overlays. | A status must still belong to the correct row when shadows disappear. |
| Type | Use a display face for chapter openings, sans serif for controls, and tabular figures for comparisons. | Readers scan a deadline differently from a chapter title. |
| Icons | Start with rounded line icons. Give icon controls accessible names. Keep words visible for consequential actions. | An arrow alone can mean either navigation or submission. |
| Color | Use one palette for emphasis. Give each status a text label. Keep focus distinct from selection. | A pink button cannot prove delivery. |
| Motion | Show the new state first. Animate only the detail that connects it to the previous state. | A person who interrupts the movement must still get the current result. |

### Color and mood

Start with **Megumi pink**. The other [palettes](../apps/docs/guide/palettes.md) are Utaha red, Izumi sky blue, Michiru mauve, Eriri yellow-green, and Tomoya indigo. Test each palette with Daylight, Golden hour, and Night. A mood sets the surrounding light. A palette sets the accent family.

Keep the petal color for identity. Derive text, fill, edge, and focus colors against their actual surfaces. In experiment 8, 13 of 18 raw pairs missed 4.5:1. Test normal text at 4.5:1 or higher. Test large text, essential control boundaries, and focus indicators at 3:1 or higher. Measure the final layers in every mood.

### Layout and interaction targets

Use these starting values for the pilot. Revisit them with real components before defining shared tokens.

- Start with a 4 px spacing unit. Try 8 px within a group and 16 px between groups.
- Aim for 45 to 75 characters per line of prose at a line height of 1.5.
- Let actions wrap before labels clip. Keep the reading order when columns stack.
- Allow 44 × 44 CSS px per touch target and 32 × 32 CSS px per pointer target.
- Show feedback within 100 ms. Delay an optional spinner by 200 ms. Keep pending text available immediately.
- Keep focus visible. If an action disappears, move focus to the next relevant control or result.
- In a modal, keep keyboard focus inside. On dismissal, return focus to the trigger if it still exists.
- Announce a changed result once. A change of appearance must never repeat the announcement.

For a stationary reading card or timesheet, [start with 16 px corners and no shadow](home/surfaces.md). Treat these as provisional. When several shifts change, [put each reason under its shift](home/reconcile.md) even if the total stays the same.

## Prove the design

Use the [token and Expression architecture](architecture.md) for the Svelte pilot.

1. Run the [Expression tests](expressions.md#acceptance-tests) in both the chapter review and the payroll correction.
2. Show the task in a working block. Link the example directly to the relevant API reference.
3. Give readers a direct route back from the reference to the interrupted example.
4. Ask people who write and people who process corrections what changed, who knows, and what the next action does.
5. Include people who use a keyboard or assistive technology. Record unexpected answers and any unintended disclosures or duplicate actions.
6. Record the lead, supporting principles, observations, and gaps in the [pull request](../.github/pull_request_template.md).

The [prototype tests](../experiments/philosophy/atlas/README.md) cover the studies. The [Svelte pilot](pilot/README.md#reproduce-the-review) adds browser tests. The [keyboard and Orca checks](home/accessibility.md) cover two stories. Human listening and [participant trials](REPORT.md#what-to-test-with-people-next) remain open.
