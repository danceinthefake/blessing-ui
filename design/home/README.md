# Experiment 8.1 · First impressions

**Selected direction: B · Story panels.** The [preview](http://127.0.0.1:4291/) opens on B. A and C remain available in the switcher and through the links below for future comparisons.

A developer arrives with a problem. A request failed after the work was saved. What should the button do now? Each homepage lets the visitor experience the answer as a writer and a payroll clerk.

Run `node design/home/serve.mjs` from the repository root. The preview uses local Svelte sources. [Experiment 8.2](discover.md) adds local Explore, Components and Blocks routes. **Get started** opens the component catalog and leads into the [reading list journey](journey.md). Guide links lead to published documentation. The installation command installs the published package. Expression controls demonstrate unreleased work.

| Opening | What leads | Judgment |
| --- | --- | --- |
| [A · Opening credits](http://127.0.0.1:4291/#a) | The title opens onto an illustrated coastal railway. | Strongest sense of place. The demonstration takes longer to reach, especially on mobile. |
| [B · Story panels](http://127.0.0.1:4291/#b) | A cut through the scene draws the eye toward the title and two paths into the library. | The art stays visible without sitting behind the copy. The mobile opening spends its first panel on illustration. |
| [C · Live studio](http://127.0.0.1:4291/#c) | A dark stage puts the working component beside the promise on desktop. | Best for evaluating behavior immediately on desktop. The image recedes and the advantage narrows when the columns stack. |

[Inspect Button](reference.md) opens the API details for the current step and returns to the live example.

These are layout studies. They share the same actions, content, palettes and example state. No new runtime Expression is introduced.

## Follow the decision

**Consumer becoming creator** leads this study. A visitor can take a turn before installing anything. **Art and love** keeps attention on the revision. **Archetype and authenticity** distinguishes receiving hours from approving them. **Belonging and voice** keeps the author's notes private. **Possibility and commitment** separates a local save from a receipt. **Comparison and self-worth** lets the reader compare outcomes without rating the people involved.

Manuscript leads on arrival. Name the library, its framework and the subject of the example. Threshold leads before sending. Name the recipient and the consequence. Exchange leads after the interruption. State what succeeded and offer a delivery retry. The result identifies who has the work now.

Continuity keeps the example in place. Composition frames its contents. Dialogue emphasizes the response edge. Narration changes the reading face. All four use the same Card and Button and retain the facts when a visitor changes the palette or layout.

## Review

1. Send the chapter, then change the opening. Check that retrying can only deliver the saved revision.
2. Switch to Timesheet and try the same interruption. Ask who still needs to approve the hours.
3. Return to Chapter. Change the Expression and palette. Check the earlier result.
4. Run `node design/home/check.mjs` for keyboard, state, layout and axe checks. The 36 cases pair each palette with one viewport per opening under reduced motion and both system color preferences.

These judgments come from design review. Test first impressions with readers before publishing B. Ask what Blessing UI does, where they would start and what happened after Send.

## Contrast review

With a dark system preference, B kept a light card while its component text switched to Night. Body contrast fell to 1.11:1 and the selected Megumi tab to 1.90:1. The original scans ran with a light preference only.

The initial fix gave all three studies explicit Daylight component colors. C keeps its dark stage. Under either preference B reaches 15.26:1 for body text and 5.23:1 for the selected Megumi tab. [Experiment 9.1](moods.md) adds coordinated Night and Golden Hour surfaces and foregrounds.
