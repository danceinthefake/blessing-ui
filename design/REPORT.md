# The week still says 22 hours

**Blessing UI · Design report · Phases 8 and 9**

The [Phase 10 audit](home/audit.md) revisits these decisions with the updated Blessing Agent UX skills. The [Phase 25 report](validation-report.md) follows the decisions through the library, the guide and four installed apps.

Bayu opens Rina’s timesheet. The week of 16–22 May shows 22 hours before the correction and 22 hours after it. He could approve it without noticing that Wednesday’s lunch break counted as work and Friday’s late handover went unrecorded. One hour came off. One went back on.

[Open the two corrections](http://127.0.0.1:4291/#reconcile) and switch to Bahasa Indonesia at 360 px. In A, Friday’s explanation takes seven lines in a narrow column. In B, it takes two lines under Friday. At 560 px, B costs 39 px of extra height. **Keep B for multiple corrections.** A reviewer should be able to follow each change back to its reason, even when the total tells them nothing changed.

That is what **Told like a Story** means for a table. **For Everyone** asks us to give a shift worker’s explanation the same care we give a writer’s sentence.

## The decision

Carry **one design language and four Expressions** into the next Svelte and documentation work. Open the documentation with **Story panels, Continuity, Megumi and Daylight**. Keep the two other [homepage studies](home/README.md) available for comparison. The next question is whether people can explain what happened and resume safely after an interruption.

The [rediscovery report](../experiments/philosophy/REPORT.md) traced the principles back to the [six threads](../DESIGN-LANGUAGE.md#the-six-threads). The five documentation studies and fifteen follow-up experiments tested those principles in working examples. These are local previews. The published 0.16.0 package lacks the Expression provider.

## One word, three decisions

In [Chapter](http://127.0.0.1:4291/#chapter), Maya suggests adding *last* to “The train left at six.” Suddenly the girl on the platform has no later train to catch. The writer accepts the edit. Draft 5 saves. The reply fails.

| The writer’s question | Which principle leads and why | What the design must preserve |
| --- | --- | --- |
| What does *last* change? | **Manuscript** gives the word its sentence. | Compare the original with the proposal. Keep Maya’s revision 4 distinct from private draft 5. |
| What will Maya see? | **Threshold** puts the disclosure beside the choice. | The writer can accept or decline. Only the decision goes to Maya. |
| Did she get my answer? | **Exchange** identifies the unfinished part. | A known failure offers **Retry reply**. A missing receipt offers **Check delivery**. Both preserve the saved edit. |

The lead changes within one interaction. Contributors record that choice in the [design review](../DESIGN-LANGUAGE.md#design-review-process). The application owns the facts. An Expression arranges them.

Across [16 chapter recoveries](home/chapter.md), accepting changed the draft once. Declining left it untouched. [Rina’s submission](home/correction.md) followed the same rule. A failed submission needed two attempts and one save. A lost confirmation needed one attempt and a lookup. [Bayu’s review](home/timesheet.md) begins when he receives the request. Approval still leaves payroll processing ahead.

### How the six threads changed the work

| Thread | Reasoning and consequence |
| --- | --- |
| Art and love | Criticism can feel personal. Anchor Maya’s suggestion to the word she wants to change and keep the author’s work safe during a failed reply. |
| Archetype and authenticity | A job title can obscure who has authority now. Distinguish Rina’s submission, Bayu’s decision and payroll’s responsibility. |
| Possibility and commitment | Silence after sending leaves more than one possibility. Check the original request before offering another send. |
| Consumer becoming creator | Trying the component gives readers a starting point for their own work. Carry that exact example into an editable project. |
| Belonging and voice | Accepting help still leaves the writer in charge. Name the audience before sending and keep private notes out of the reference and example link. |
| Comparison and self-worth | People need a comparison they can act on. Show Rina which hours changed and give her room to explain each one. |

## Where the anime influence belongs

On the [homepage](http://127.0.0.1:4291/#b), the railway has its own panel. The cut between the scene and the title keeps the illustration visible and gives the copy a predictable background. A gives the setting more room. C reaches a working example sooner on desktop. B keeps both paths into the library clear, though the illustration still comes first on mobile.

Inside a professional task, the influence comes through [framing and reading order](home/structure.md). Turn on **Structure only** in Chapter to compare all four. The [motion study](home/motion.md) adds an optional cue to the same change.

| Expression | Creative reference | What remains at rest | Optional cue in the reading study |
| --- | --- | --- | --- |
| **Continuity** | Anime | A stable marker keeps the current result easy to locate. This makes it the default. | A point follows the change. |
| **Composition** | Manga | Frames separate the evidence from the decision. Allow room for long labels. | Two edges close around the result. |
| **Dialogue** | Visual novel | A response sits beside the request it answers. Avoid repeating a speaker or status. | The prompt lifts and the answer follows. |
| **Narration** | Light novel | One column carries the reader from context to consequence. The action may sit farther down. | A stroke follows the changed phrase. |

Use [one inheritance chain](home/inheritance.md) from application to section to component. Any of the four can appear at any level. Resolve animation independently along the same path. System reduced motion takes precedence. An [Expression change](home/expressions.md) must leave the request, focus, note and outcome intact.

### Three places the first design failed

- **Color.** A dark browser preference once left the homepage body at 1.11:1. With [coordinated surfaces](home/moods.md), the Megumi example reached at least 13.56:1 across Daylight, Golden Hour and Night. Keep all six palettes. In the blocks, the lowest measured Megumi primary label contrast was 4.515:1, just above the 4.5:1 target. [Remeasure](home/contrast.md) after changes to the fill or label.
- **Space.** At 260 px, a single inline reason made Friday’s row 143 px tall. A separate note kept the row at 38 px. For [one changed shift](home/surfaces.md), try moving its reason below the total when the table has less than 300 px. That cutoff fits one English sample. The proposed 16 px corners and flat panels remain a visual preference. For [multiple changes](home/reconcile.md), keep each reason under its shift. The English and Indonesian [width checks](home/languages.md) establish fit. Readers still need to judge clarity.
- **Feedback.** Bayu saw the same pending decision three times. After approval, Orca could announce only “Start again as Rina.” Use one frame for the [embedded single-reviewer decision](home/accessibility.md) and associate the outcome with the next focused control. Preserve the full component for other review structures.

## The developer comes back tomorrow

A developer can [find a component by task or name](home/discover.md), [try Excerpt](home/learning.md), [customize it](home/playground.md) and [build a project](home/journey.md). The first download test passed. Then a reload turned Friday’s handover into a chapter. The developer could have downloaded the wrong app.

[Reopen Friday’s handover](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project). The local link restores the active passage and seven settings. Reading status, unsent notes and business decisions stay out of it. The [contextual reference](home/reference.md) solves a shorter interruption. Escape returns to the inspector trigger. The explicit return action resumes the unfinished task.

## What the evidence supports

| Question | Recorded evidence | Limit |
| --- | --- | --- |
| Can the presentation change safely? | [48 direct switches and 72 inheritance states](home/expressions.md) preserved the work in progress. The expanded contrast check covered 432 opening layouts. | Selected tasks and color pairs in Chromium. |
| Does the next action carry the result? | [16 keyboard journeys and 32 dialog round trips](home/accessibility.md) passed. After the fix, Orca’s speech log recorded all 40 expected results once per complete run. | Speech output cannot establish what someone heard or understood. |
| Does the example survive the journey? | [3,456 URL conversions](home/return.md) passed. The chapter and handover both installed and ran. Each downloaded Excerpt.svelte matched its clipboard sample byte for byte. | Two installed projects using one component and a development package. |
| How much of the library supports Expression? | The [source inventory](migration.md) found wiring for 446 public Svelte components and 48 copyable blocks. | Each component still needs design review in context. |

To try the examples, run `pnpm --filter blessing-ui build` and `node design/home/serve.mjs` from the repository root. The [experiment index](README.md) links to individual checks and measurements. The [starter setup](home/journey.md) lists the tools for installing the downloaded apps.

## What to test with people next

Open the [moderator setup](http://127.0.0.1:4291/session.html) and follow the [Phase 16 session guide](participant.md). Keep the comparison pages out of sight. They reveal the interruptions and the number of corrections.

Use the local examples with writers, people who review hours and developers. Include Indonesian readers and people who use a keyboard or screen reader. Give each person the task before explaining the design. Record their first answer and first action.

1. **The writer or payroll worker** loses a receipt. [Vary the opening story and both outcomes](receipt-order.md#run-the-comparison). Ask what the next press would do before and after the second check. Listen for a lookup mistaken for a second send.
2. **The reviewer** sees [two different weeks](second-week.md), one table at a time. Vary the opening week and layout independently between people. Ask what changed and what checking a reason means. Record missed shifts, mismatched reasons and any assumption that payment has occurred. Use the first table for unaided discovery.
3. **The developer** resumes yesterday’s handover. Ask them to build the example they left open. Check the passage, reader and animation settings in the running app.

If someone misses Friday’s hour, revisit the placement of the reason before changing the styling. If someone resends a request, revisit the distinction between failure and uncertainty. The homepage study always finds the original request. Both the [studio](delivery.md) and the [participant tasks](receipt-order.md) can leave delivery unresolved. A production service still needs a way to reconcile the original attempt.
