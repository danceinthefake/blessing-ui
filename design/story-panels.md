# Story panels on the documentation homepage

A developer sees a train and two ways to begin. They can install Blessing UI or try sending a chapter. The example earns a second look if the developer can explain what Maya received, then use the same controls to tell whether Bayu approved Rina’s hours.

## What leads each moment

The [first visit](implementation-handover.md) puts **Told like a Story** first. **For Everyone** changes the language, the work and the recipient. Each example keeps its own place when the reader switches.

| Moment | Lead and reason | How the other two help |
| --- | --- | --- |
| Arrive | Threshold gives the reader a choice between installation and trying a component. | Manuscript separates the coastal scene from the promise. Exchange names both destinations and lands focus at the example. |
| Choose a presentation | Threshold lets the reader change one setting at a time. | Manuscript keeps the work visible. Exchange distinguishes the selected palette from the one that would be chosen next. |
| Send | Manuscript identifies the revision or week before anyone acts. | Threshold names what travels and what stays private. Exchange names the recipient and their responsibility. |
| Recover and confirm | Exchange explains that saving succeeded and delivery failed, then names the recipient on receipt. | Manuscript holds the subject steady. Threshold limits the retry to delivery. Reset affects only the current example. |
| Inspect and install | Manuscript connects the current action to its Button markup. | Threshold offers a return to that action or a guide. Exchange shows what the application still handles and confirms copying the install command. |

The [six threads](README.md#from-six-threads-to-one-design-language) give these decisions practical consequences. **Consumer becoming creator** gives the reader a route from trying the Button to inspecting it and returning. **Art and love** keeps the work safe through failure. **Belonging and voice** leaves the author’s notes private. **Archetype and authenticity** gives Bayu responsibility for approval even after delivery. **Comparison and self-worth** compares what changed in the work, without scoring either person. **Possibility and commitment** permits retry only after known failure. A lost confirmation needs a lookup in the separate editing exercise.

## What the reader can change

[The homepage](../apps/docs/.vitepress/islands/HomeBrochure.svelte) shares one [example](../apps/docs/.vitepress/islands/home/StoryDemo.svelte) between languages. The example provides a section override in the existing Expression chain. The Card and Button inherit it. The URL can carry the example, Expression and motion preference. No simulated receipt survives a reload. The inspector uses Button props from 0.16.0.

| Expression | What to look for | Observed in the example |
| --- | --- | --- |
| Continuity | Stay with the subject as the status changes. | The title stays in place and a point moves along the edge. |
| Composition | Read the saved work and delivery status together. | A frame groups the facts and the cue expands to the frame edges. |
| Dialogue | Follow the prompt, choice and answer. | A rule marks the response and the cue passes between sides. |
| Narration | Read through to the consequence. | The passage uses serif text and the cue follows the line. |

The [browser checks](../e2e/home.mjs) change Expression during a failed delivery. Each treatment keeps the same retry. The two final receipts say different things. Maya has revision 4 for review and the author’s notes stay private. Bayu has Rina’s 23 hours and approval is pending.

## Checks on the built site

Both actions fit on the first screen in English and Bahasa Indonesia. The train takes more space on a tablet. At 768 × 840 the reader still has 225 px below the actions. On the smallest phone, the actions share a row and leave room for the start of the example.

The numbers below are the bottom edges of the two actions in CSS pixels, measured from the top of the viewport. Each pair gives **install / secondary**. The secondary action changed from browsing components to trying one. The catalog remains in navigation.

| Viewport | English at `2c0bb413` | Bahasa Indonesia at `2c0bb413` | Story panels in either language |
| --- | ---: | ---: | ---: |
| 320 × 640 | 546 / 602 | 571 / 627 | 505 / 505 |
| 360 × 720 | 522 / 578 | 546 / 546 | 532 / 532 |
| 768 × 840 | 466 / 466 | 466 / 466 | 615 / 615 |
| 1366 × 840 | 526 / 526 | 526 / 526 | 521 / 521 |

We compared fresh Chromium visits to both local production builds with Megumi and Daylight. The three smaller sizes used emulated touch. We started recording before navigation, measured after fonts loaded and followed installation by keyboard, Back and reload. We ran [paired layout and state checks](revalidation.md#phase-261--where-does-the-next-step-land) with Blessing UX 0.2.0 in Codex. Its audit code and five UX skills matched the installed 0.3.0 files byte for byte.

- **Layout.** The first comparison found the two tagline boxes overlapping by up to 3.12 px. Increasing their gap from 4 to 12 px fixed it. The two small labels identify the Svelte version and the simulation. The diagonal cut separates the panels in the scene. We kept those details and deferred shared type scale changes. The desktop install guide still shifts its header by 32 px as the sidebar loads in both builds.
- **Access.** Chromium and Firefox exercised both journeys, fast repeated presses, saved preferences, focus return and the four motion cues. Disabling Expression motion or requesting reduced motion removed the cues. In forced colors a double underline marks the selected palette while an outline follows focus. Header and main controls met 32 px pointer and 44 px touch targets at 15 widths from 320 to 1920 px. Whole-page axe checks covered the opening, menu and inspector in both languages at 320 and 1366 px.
- **Color.** Across six palettes, three moods and four Expressions, 5,094 Chromium contrast samples passed, including hover, press, pending, results, inspector and focus. White on Megumi Daylight `#cc466a` measured 4.515:1. Essential edges and focus cleared 3:1.
- **Size.** The sum of individually gzipped HTML, JS and CSS requested on first load fell from 243.3 to 225.4 kB in English and from 243.3 to 225.5 kB in Indonesian. The inline scene brought the page from 470 to 634 elements. The performance tool estimated more than four sequential requests in both builds. This local sample gives no reliable LCP or INP comparison.
- **Package.** The [packed consumer](../e2e/consumer-svelte/check.mjs) measured 4,460 bytes of gzipped CSS and 1,672 bytes of JS for Button, and 89,932 bytes of CSS and 404,894 bytes of JS for the catalog. All four budgets held. The install command copied in both languages. All twelve inspector snippets type-checked against the pinned npm package at 0.16.0 with a local pending flag and action handler.

## What still needs a reader

Before the first click, ask where the visitor expects each action to lead. After a retry, ask what the recipient can do now. The [five reader tasks](participant.md#phase-26--try-the-revised-previews) also cover distinguishing selection from focus, undoing a reading change, checking a missing confirmation and separating delivery from approval for Friday’s hours. Participant sessions, physical touch and assistive technology testing remain open. Keep session records outside the repository.
