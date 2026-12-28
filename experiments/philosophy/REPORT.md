# The last train left at six

**Blessing UI · Design rediscovery · Experiments 1–12**

A writer types *The train left at six.* Maya, the editor, suggests adding one word.

*The **last** train left at six.*

Now somebody might be stranded. The writer accepts the edit. The draft saves. Maya’s notification fails.

What should the button say?

**Retry reply.** Two ordinary words tell the writer that the sentence is safe, the conversation is unfinished, and the next click will do exactly one thing. That is the clearest example we found of **Told like a Story**.

My recommendation is **one shared design language with four Expressions**. Keep the six philosophical threads. Give Manuscript, Threshold, and Exchange different jobs within the same interaction. Keep color, atmosphere, and motion independently adjustable. Start with Continuity and Megumi pink for the next prototype.

[Try the final scene](http://127.0.0.1:4288/#12) · [Open the studies and reproduction notes](atlas/README.md) · [Read the six definitions](../../DESIGN-LANGUAGE.md#the-six-threads)

## The question changed halfway through

In [Experiment 1](README.md) we asked what each philosophy could ask of a component. Three answers per thread gave us eighteen candidates. A carelessly placed “Retry” exposed the first problem. If a send request arrives but its reply disappears, sending again might create a duplicate. Our small model had a dead end until we gave the writer a way to check the original request. A real application needs the service to support that check.

[Experiment 2](languages.md) organized the candidates into three languages. We spent [Experiment 3](preview/README.md) asking which one should lead. The writer’s problem makes a stronger case for changing the emphasis as the task unfolds.

| Moment | What the person needs | Judgment |
| --- | --- | --- |
| Reading Maya’s proposal | See which word changed without losing the sentence | **Manuscript** keeps the work in view. Use a precise reference, local comparison or margin note. |
| About to accept | Know what will change and who will see it | **Threshold** puts the consequence beside the commitment. Give extra emphasis to sharing, loss of access, or a closing opportunity. |
| Waiting for a reply | Know what arrived, who is responsible, and what can still be done | **Exchange** names the recipient and the next available action. Keep private changes separate from delivery. |

A user should never have to choose one of those three to get the other two protections. I would keep them as design guidance. Adding a public language switch would create three versions of the same product decision and burden developers with choosing which part of the story to tell.

## What should survive a change of style?

[Experiment 4](components/README.md) let eight component groups share one chapter. Typing changed the card before saving. Sending a copy required a separate decision. That distinction held even with the artwork hidden. [Experiment 5](identity/README.md) then let us vary geometry, typography, depth, color, iconography, signature, and motion separately.

Here is where I would draw the line between a shared rule and a stylistic choice.

| Thread | What I would require | Why the distinction matters |
| --- | --- | --- |
| Art and love | Identify the piece of work affected. Preserve effort through an error. | A writer can act on a specific comment. A failed reply should never undo a successful edit. |
| Archetype and authenticity | Show roles in context. Let the same person move between reading, creating, and reviewing. | A label like “editor” describes a responsibility here. It cannot define a person everywhere. |
| Possibility and commitment | Distinguish preview, pending, confirmed, unknown, and failed wherever those states exist. | A press establishes intent. Only evidence can establish receipt. |
| Consumer becoming creator | Keep a path from the original to a change and back to a readable result. | Someone editing a sentence needs to judge it in context. A reader can also simply keep reading. |
| Belonging and voice | Show an action’s audience and preserve the affected person’s choice. | A writer can accept, decline, or defer help. A private draft and a shared decision can coexist. |
| Comparison and self-worth | Give comparisons a useful reference point and a next action. | Compare the two versions of the sentence. Ranking writers adds no information about the edit. |

These are proposed requirements for the next design language. The existing lean, pill, flower, accent, shadows, and overflow have different jobs. **Keep the flower and wordmark.** They carry the identity’s history. **Reserve the lean for selected framing details.** A speaker tag can benefit from character while a frequently read number benefits from stability. **Leave the radius, shadow strength, and overflow treatment open.** A preference on one reading card cannot settle their value in a dense table.

## A story should still work on a still page

[Experiment 6](http://127.0.0.1:4288/#6) gave us a useful control. Choose **Decoration only**, then **Hide cues**. All four versions become the same arrangement. Switch to **Structure**. Even without the art, the relationship between the lines changes.

[Experiment 7](http://127.0.0.1:4288/#7) added a second test. If the writer saves and immediately undoes, an animation that finishes late must never announce an obsolete result. We updated the text first and canceled outstanding animation on each new action.

| Expression | Static identity | Optional movement | When I would reach for it |
| --- | --- | --- | --- |
| Continuity · Anime | The same subject stays anchored along a path | A point follows the change | Start here for mixed workloads. A small cue can survive in a narrow row. |
| Composition · Manga | Two related facts occupy deliberate frames in reading order | The edges close around the result | Reviewing differences or comparing outcomes. Repeating heavy frames everywhere can make every item demand attention. |
| Dialogue · Visual novel | Request, speaker, and response have distinct places | The reply follows the action in two beats | Handoffs and feedback. A private setting needs no invented speaker. |
| Narration · Light novel | A reading sequence connects the event to what follows | An underline traces the reading direction | Chapters, guides, and explanations. Keep common controls short. |

All four are first-class. Continuity is my proposed starting point because it needs little extra room. That is a design judgment, with no participant preference data behind it. Keep one inheritance path from application through section to component. Each level can choose any Expression. An animation override affects movement alone, and system reduced motion wins.

Use 140 ms as a quiet starting point and try 240 ms for occasional emphasis. The study verifies interruption behavior. It does not establish ideal timing.

## The color that needed two lives

An Eriri petal looks vivid beside the others. Put white text on it and the contrast falls to **1.49:1**. Put the same yellow on the Night surface and the pair reaches **12.21:1**. The color did not become more meaningful at night. Its surroundings changed.

[Experiment 8](http://127.0.0.1:4288/#8) measured the following raw swatches against the prototype surfaces. Ratios are rounded to two decimals.

| Palette | Daylight | Golden hour | Night |
| --- | ---: | ---: | ---: |
| Megumi | 3.59 | 2.96 | 5.05 |
| Utaha | 4.54 | 3.74 | 3.99 |
| Izumi | 3.43 | 2.83 | 5.28 |
| Michiru | 3.31 | 2.72 | 5.49 |
| Eriri | 1.49 | 1.22 | 12.21 |
| Tomoya | 4.13 | 3.40 | 4.39 |

**Thirteen of eighteen** raw pairs fell below the study’s 4.5:1 normal-text threshold. All eighteen tuned samples reached the trial target of 7:1 using a simple tint or shade. The trade-off is visible. On white, Eriri moved from bright yellow-green to dark olive. Keep a recognizable petal swatch and derive functional colors per surface. Before adopting tokens, check hue fidelity, actual layers, focus, and status text separately. This experiment tested the raw petals and proposed samples, not the shipped library’s compliance.

In [Experiment 9](http://127.0.0.1:4288/#9), a shorter label did not buy a single-row layout at 260 px. Both English and Indonesian actions needed two rows in all four type treatments. At 460 px the English pair fit on one row. Let actions wrap. Use a readable display voice at chapter openings, sans labels and aligned figures where people scan. I favor rounded line icons as a quiet default. The icon-only example preserved accessible names, but a visible arrow still leaves room to wonder whether it navigates or submits.

## For Everyone is a question about consequences

In [Experiment 10](http://127.0.0.1:4288/#10), six people used the same sequence of choosing, checking, and acting. Giving them all the same success message would have told five or six different half-truths.

| Setting | What a receipt can say | What it cannot promise |
| --- | --- | --- |
| Creative studio | Maya received revision 5 | Maya approved the ending |
| Service desk | The incident has an owner | The incident is resolved |
| Payroll | A correction awaits approval | Pay has changed |
| Store | The exchange request arrived | A replacement shipped |
| Family calendar | Availability was shared | The date is settled |
| Learning | A private answer was checked | A grade was recorded |

Keep the anime influence in sequencing, framing and the care given to a response. A payroll operator needs the corrected hours and deadline in reach. The family needs a labeled date. Someone practicing a lesson deserves to know who can see the result. These examples support a shared design discipline. They provide no basis for claiming that every audience has validated it.

## A reader in a hurry is still a reader

[Experiment 11](http://127.0.0.1:4288/#11) starts with a writer pressing Send twice on a slow connection. The guided route leads through installation, Button, a working simulation, a block gallery, and selected API details. A developer debugging a form can go directly to **Button API**. Both routes can return to the same pending example.

I recommend keeping the chapter structure and giving every component a direct reference route. Let the opening earn attention with a real question. Let the example demonstrate the answer. Keep defaults, errors, and keyboard behavior easy to find. Search should reach those facts without requiring a tour. The study uses a six-page mock and a local search vocabulary. It does not replace or evaluate the entire documentation site.

## The last test

Open [Experiment 12](http://127.0.0.1:4288/#12). Leave **Interrupt the first reply** checked.

1. Preview the edit. Maya has revision 4. The writer has private draft 5.
2. Apply and reply. The sentence changes. The notification fails.
3. Change the application to Narration, the section to Composition, and the component to Dialogue. Switch to Night. Turn off the artwork.
4. Retry the reply. Read the receipt.

The count is **one local edit, two reply attempts**. Decline through the same interruption and the count becomes **zero local edits, two attempts**. Both paths protect the writer’s decision. Neither sends the private chapter.

That is the strongest result of this series. A visual treatment can change everywhere while a promise to the person stays intact.

## What I would take into production next

Build one small Svelte pilot around the draft, the review decision, and the receipt. Keep the four Expressions, independent palettes, and reduced-motion priority. Reuse the pilot for a timesheet correction before extending the pattern to the full library. Make the application responsible for delivery evidence and permissions. Let components convey what the application actually knows.

Before freezing a visual signature, run a blind comparison with creative and professional users. Ask which copy the editor has, what the next click changes, and what remains private. Include keyboard and assistive-technology users. An unexpected disclosure or duplicate action warrants revision even if the treatment is visually popular.

### Evidence and limits

- The [browser checks](atlas/check.mjs) passed in Chromium. They cover initial layouts at 320, 768 and 1280 px, rapid undo and reduced motion, color calculations, label controls, interrupted tasks, documentation navigation, and the final review.
- The final test exercised 100 inheritance settings during a failed reply, then 72 Expression, palette and mood combinations at each of two widths. These are separate checks. It did not exhaust every interaction across their Cartesian product.
- The earlier [review](preview/check.mjs), [component](components/check.mjs), and [identity](identity/check.mjs) checks passed again. The [offline build](atlas/offline.mjs) traversed all seven new studies without network access.
- No live deliveries, payments, grading, production component migration, formal accessibility certification, or participant trials occurred. The prototypes can demonstrate behavior. The design judgments remain open to human evidence.
