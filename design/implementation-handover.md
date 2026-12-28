# Implementation handover · The first visit

A developer opens Blessing UI on a tablet. The train catches their eye. They can install the library, or try sending a chapter to Maya before deciding. After the example, they should know exactly what Maya received and what stayed private.

**Build Story panels on the English and Indonesian homepages first.** The [Phase 26.6 decision](revalidation.md#phase-266--what-to-build-first) came from a working preview. The public site still has a different opening and navigation. The first implementation succeeds when both journeys work inside the real site.

## Where to start

Confirm the [audit fixes](pre-pr-audit.md#before-merge) and the latest CI results before merging the experiment branch. After it merges, start a new bb thread and a focused branch such as `feat/docs-story-panels` from updated `main`. Use the merged files as the handover. Keep this first change small enough to review the homepage, its example and its tests together.

- **Already in development** · Core tokens, Svelte Expression support, component fixes and copyable blocks. The [migration inventory](migration.md) counts wiring across 446 components and 48 blocks. Individual visual and interaction reviews still matter. The published 0.16.0 package lacks this API.
- **Working study** · Run `pnpm --filter blessing-ui build`, then `node design/home/serve.mjs`. Open [B · Story panels](http://127.0.0.1:4291/#b) and [B in Indonesian](http://127.0.0.1:4291/?lang=id#b). Use [Home.svelte](home/Home.svelte) to understand the interactions. Leave the study controls, simulation switches and comparison links in the study.
- **Production target** · [English](../apps/docs/index.md) and [Bahasa Indonesia](../apps/docs/id/index.md) share [HomeBrochure.svelte](../apps/docs/.vitepress/islands/HomeBrochure.svelte) through the [docs renderer](../apps/docs-kit/scripts/render-md.mjs). Work in the shared island and its styles. Keep the site base path, language, navigation and saved preferences. Avoid editing generated HTML.

## Decide what leads each moment

Read the [Story](../apps/docs/design/story.md), [Brand](../apps/docs/design/brand.md) and [design review process](../DESIGN-LANGUAGE.md#design-review-process). **Told like a Story** is the primary promise in every component, block, guide and Expression. **For Everyone** asks us to test the same promise in another context. Keep the anime influence in the scene, framing and timing. Keep the words, controls and outcomes clear enough for a working day.

Use the [six threads](README.md#from-six-threads-to-one-design-language) to explain decisions. For example, **Belonging and voice** gives the author control over what leaves the draft. That is why the recipient and privacy boundary belong beside the action. **Possibility and commitment** explains why a lost confirmation calls for checking the first attempt before offering another send.

Record the lead, the reason and both supporting roles before drawing each moment. These are three principles of one design language.

| Moment | Lead and reason | How the others help |
| --- | --- | --- |
| First visit | Threshold leads because the visitor must choose where to begin. | Manuscript gives the scene and both taglines space. Exchange makes the result of each link clear. |
| Before sending | Manuscript leads because the writer needs to recognize the chapter, revision and audience. | Threshold names the action and what stays private. Exchange identifies Maya as the next reviewer. |
| After sending or interruption | Exchange leads because the writer needs to know who can act now. | Manuscript holds the subject steady. Threshold offers only a safe next action. |

## Build the two paths

1. **Install.** Keep **Get started** → `/guide/install` and **Mulai** → `/id/guide/install`, respecting the base path. The study points to the catalog. Preserve access to the catalog through site navigation.
2. **Try a component.** Give the secondary action a localized name. Move the viewport and keyboard focus to the beginning of the working demo. The next Tab should reach the first useful control. Let visitors switch between Chapter and Timesheet without losing their place.
3. **Make the outcome precise.** In the homepage Chapter example, Maya receives revision 4 for review. Notes stay private. In the later [editing exercise](http://127.0.0.1:4291/?scenario=unknown#chapter), only the decision travels and draft 5 stays private. A known delivery failure permits retrying delivery alone. A missing confirmation calls for checking the original attempt. Keep the demo local and clearly identified as an example.
4. **Try the professional case.** Bayu receiving Rina’s 23-hour week still leaves approval pending. Keep this separate from the moderator’s nine-hour entry for Rani and the [two corrections that still total 22 hours](home/reconcile.md). Use the latter two as separate validation tasks.

## Preserve the choices

[Expression](expressions.md) controls presentation. Use one application → section → component chain. Resolve each setting from its nearest explicit value. A component override stays local. `provideExpression` supplies context and `useExpression` reads it. Keep `expressionMotion` independent. System reduced motion wins. The task, recipient, available actions and result stay the same in all four treatments.

| Public name | Studio reference | What to look for |
| --- | --- | --- |
| Continuity, the default | Anime | Keep the subject in place as attention moves to the result. |
| Composition | Manga | Group related facts within a frame and keep the reading order clear. |
| Dialogue | Visual novel | Connect the prompt, the choice and the answer. |
| Narration | Light novel | Lead the eye through the passage, decision and consequence. |

Color remains independent. Start a fresh docs visit with Megumi and Daylight. Preserve Utaha, Izumi, Michiru, Eriri and Tomoya as named choices, along with Golden Hour and Night. Respect saved preferences. Keep the five-petal mark, open center and decorative lean. Keep action labels upright.

The two B choices are independent. Keep [A · Opening credits and C · Live studio](README.md#decisions-and-alternatives) available if people miss the setting or demo. For multiple corrections use **B · Under each shift** at every width. Reconsider **A · Automatic** if readers match both reasons equally well. Defer shared corner, type-scale and cue-direction changes until more components have been checked.

## Prove the first change

- Extend [the docs browser checks](../e2e/docs.mjs) to find both actions by localized accessible name. Verify both are visible without scrolling at 320 × 640, 768 × 840 and desktop in both languages. Follow each by keyboard. Check focus, Back, reload, language, palette, mood and motion on the built site.
- Run `pnpm docs:build` and `pnpm docs:preview` from the root. In another terminal run `node e2e/docs.mjs`. Check all four Expressions, animation off, system reduced motion, forced colors and fast repeated presses. Keep focus visually distinct from selection.
- Follow the [paired UX check](revalidation.md#phase-261--where-does-the-next-step-land). Record the installed Blessing Agent version. Phase 26 used UX 0.3.0. Start state recording before navigation, collect layout after fonts load and compare the same routes and sizes before and after with `audit-layout` and `audit-states`. Inspect color, motion, spacing and unnecessary repetition in context.
- Check the 4 px grid, 32 px pointer and 44 px touch targets. Measure final color pairs in every state. Require 4.5:1 for normal text and 3:1 for large text, essential edges and focus. White on Megumi Daylight `#cc466a` measured 4.515:1 in the study. Remeasure if either layer changes.
- Use the [five reader tasks](participant.md#phase-26--try-the-revised-previews) alongside implementation. Ask where a visitor expects to land before their first click. Record the first answer before helping. Report physical touch, assistive technology and reader results separately from browser automation.

Keep research evidence outside this public repository. Bring forward only the design conclusions and appropriately anonymized observations.
