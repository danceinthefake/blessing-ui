# Blessing UI design specification

**Phase 11 · Design decisions for the next Svelte library and documentation site**

“The train left at six.” Maya suggests adding *last*. Now the girl on the platform has no later train to catch. The writer accepts. The draft saves. The reply fails.

“Private draft 5 saved. Maya didn’t receive your reply.” The button says **Retry reply**. Together they tell the writer what is safe and what one more click will do. Change the Expression, turn off motion or open the API reference. That promise must hold.

## Shared design rules

**Told like a Story** applies by default to every component, block and documentation page in every Expression. Give the person a reason to care, a choice where one exists, and a way to understand what happened. Keep the thread of the task intact through interruptions.

**For Everyone** asks us to try the interaction in another setting. Rina saved Friday’s hours. Does Bayu have them yet? A shift worker needs a precise answer as much as a writer does. Use the language, units and responsibilities of each setting.

The [Story](../apps/docs/design/story.md) explains our anime roots. The [Brand](../apps/docs/design/brand.md) defines the mark and voice. Use this specification for new design work and [Four Expressions](expressions.md) for each treatment. Earlier studies record how we reached these decisions.

| When you need to… | Start here |
| --- | --- |
| Review the experiment branch before merging | [Pre-PR audit and draft description](pre-pr-audit.md) |
| Begin implementation after the experiments | [Implementation handover](implementation-handover.md), [Phase 26.6 decision](revalidation.md#phase-266--what-to-build-first) and [five reader tasks](participant.md#phase-26--try-the-revised-previews) |
| Review the first homepage implementation | [Story panels, decisions and measurements](story-panels.md) |
| Review installation in both languages | [From installation to the first working Button](install-journey.md) |
| Find a page in either language | [Documentation search](docs-search.md) |
| Copy a command, example or block | [Taking code from the docs](docs-copy.md) |
| Adjust an Excerpt and return to it | [Returning to a passage](docs-excerpt.md) |
| Run a passage in a Svelte app | [From a passage to a reading list](docs-starter.md) |
| Try and adapt a component | [From a first Button to the component reference](component-journey.md) |
| Check the library before release | [Library readiness](library-readiness.md) |
| Compare the experiments with all 446 Svelte components | [Audit findings](component-audit.md) and [searchable inventory](component-inventory.html) |
| Explain why the design works this way | [Six threads](#from-six-threads-to-one-design-language) and [which principle leads](#choose-the-lead-for-each-moment) |
| Design a control or assemble a block | [Results and recovery](#specify-the-result-before-the-appearance) and [component and block rules](#build-the-interaction) |
| Choose a visual treatment | [Visual rules](#give-the-story-a-visual-form) and [Expression inheritance](expressions.md#apply-one-expression-at-a-time) |
| Write a guide or build a preview | [Documentation journey](#teach-through-a-working-example) |
| Revisit a decision or review a change | [Decisions and alternatives](#decisions-and-alternatives), [review checks](#prove-the-design) and [study index](#documentation-and-validation-studies) |

**Scope.** Version 0.16.0 has no Expression API. The [development source](migration.md#set-the-expression) supports it. The examples in [the audit](home/audit.md) run locally. The rules below guide the redesign. Values marked for trial still need validation before they become shared tokens.

## From six threads to one design language

The [six threads](../DESIGN-LANGUAGE.md#the-six-threads) describe human tensions. Each row shows how one tension changes a design decision. The same thread can call for a different lead when the task changes.

| Thread | What the person needs and why | Principle and rule | Test the rule |
| --- | --- | --- | --- |
| Art and love | A criticism of the work can feel like a judgment of its author. Give the criticism a precise subject. | **Manuscript**. Attach the suggestion to the passage. Preserve the work when delivery fails. | Interrupt the reply. Can the writer still find the saved sentence? |
| Archetype and authenticity | A familiar title can hide a change in responsibility. People need to know who acts here. | **Exchange**. Scope a role to the task. Show actual permissions separately from a byline. | Give Maya different roles in two chapters. Can she act only where she has permission? |
| Possibility and commitment | A choice can close other paths. People need to know when that happens. | **Threshold**. Place the consequence beside the action. Distinguish intent from receipt. | Lose the receipt. Can the writer find out what happened without sending twice? |
| Consumer becoming creator | A reader who tries an edit needs to judge it in the original context. | **Manuscript**. Keep a route from the original to a preview and back. | Leave preview by keyboard. Does the draft retain the text, selection, and reading position? |
| Belonging and voice | Help can take a decision away from the person who owns it. Keep that person in control. | **Threshold**. Identify the audience. Let the writer accept, decline, or defer the suggestion. | Decline the edit. Does Maya receive only the decision while the chapter stays private? |
| Comparison and self-worth | A comparison can discourage someone unless they can see what to improve. | **Exchange**. Explain the difference and give a useful next step. Compare versions of the work. | Can the writer find the changed word and respond without a score or rank? |

## Choose the lead for each moment

Apply all three principles in the [design review](../DESIGN-LANGUAGE.md#design-review-process). **Manuscript** asks what the person must understand. **Threshold** asks what they can choose and what that choice changes. **Exchange** asks what response they need and who acts next. Lead with the question the person needs to answer first.

| Moment | Lead and reason | How the other two help |
| --- | --- | --- |
| “What does ‘last’ change?” | **Manuscript** keeps the original sentence beside the proposal so the writer can judge the meaning. | Threshold identifies the choices. Exchange names Maya as the source. |
| “Will Maya see my draft?” | **Threshold** puts the disclosure beside “Apply and reply” while the writer can still choose. | Manuscript identifies private draft 5. Exchange names the recipient of the decision. |
| “Did she get my answer?” | **Exchange** separates the saved edit from delivery so the writer can recover safely. | Manuscript keeps revision 4 visible as Maya’s copy. Threshold limits the retry to the reply. |

Record the lead, the reason and both supporting roles **before drawing the four treatments**. Revisit the lead when the question changes. Keep this decision in the [design review](../.github/pull_request_template.md). The library has one design language. Users choose an Expression. The lead has no runtime setting.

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

Save an accepted edit before sending the decision. Decline skips the edit. If the person leaves without deciding, send nothing. A timeout alone cannot establish failure. If a lookup gives no answer, keep the uncertainty visible.

The [Chapter simulation](home/chapter.md) covers a failed reply and a lost confirmation. It always finds the missing receipt. A production application must also handle failed saves, inconclusive lookups and duplicate requests. Keep the work available and explain how to verify delivery safely.

## Build the interaction

Give each part of the interface one responsibility. A small control can tell its part of the story through its label, position and response. Keep the explanation where the person needs it.

| Part | Design rule | What to check |
| --- | --- | --- |
| Action | Name the exact operation. Keep one primary action per decision. Put the consequence and audience beside it. | “Apply and reply” becomes “Retry reply” only after a saved edit and known delivery failure. Prevent a second activation while pending. |
| Field | Keep a visible label. Put the error and the next valid step beside the field. | After a failed submission or an Expression change, preserve the value and selection. Keep the person’s note private until they choose to share it. |
| Status | State what changed, what remains uncertain and who acts next. Give a complete result room to end the task. | A receipt can end with “Waiting for Bayu’s approval.” A failure to load records must remain distinct from an empty list. |
| Comparison | Align like values with their dates, units and labels. Put each explanation with the change it accounts for. | A reviewer can find both corrected shifts when the weekly total stays at 22 hours. Sorting a table preserves the identity of the selected shift. |
| Navigation and overlays | Keep the current place visible. Give each temporary view a keyboard route back. | Opening and closing a reference preserves the pending action, input and scroll position. |

### One block, one decision at a time

Rina corrects Friday from eight to nine hours. Her week now totals 23 hours. Show the original, correction, reason, recipient and any deadline before **Save and submit**. On known failure, **Retry submission** sends the saved correction. On a lost receipt, **Check delivery** looks up the request. [The submission study](home/correction.md) counts saves and attempts separately.

Once Bayu receives the request, the question changes. He can approve or return it. In the [single-reviewer example](home/accessibility.md#one-frame-for-one-decision), the block owns the frame. Keep one pending status, a visible note label and both actions. Use the development `BlessApprovalFlow` embedded treatment only for one step with one reviewer matching `me`. Keep the full list for other reviewers, multiple steps and standalone use.

A return lets Rina revise the hours, so use a neutral secondary action. Approval leaves payroll processing ahead. Checking reasons, receiving a request, approving hours and paying someone are separate events. Report only the event the application can establish.

## Give the story a visual form

Keep the anime influence in the framing, pace and response to a choice. The homepage can give an illustrated railway a whole panel. A payroll table can carry the same identity through a steady point of attention and a clearly framed change. Both must work without illustration.

Start with **Continuity**. [Each Expression](expressions.md) has a structure people can follow at rest and an optional cue for a change. Use a stable subject for Continuity, paired regions for Composition, a prompt and response for Dialogue, and a reading sequence for Narration. Keep these independent of palette and mood.

| Element | Rule | Reason |
| --- | --- | --- |
| Identity | Preserve the [five petals, open center and wordmark](../apps/docs/design/brand.md#mark). Keep the −10° lean on brand details such as the UI tag and speaker nameplates. Keep controls and text upright. | A distinctive silhouette can coexist with aligned hours and stable targets. |
| Type | Use the [core font stacks](../packages/core/tokens.css). Start with Plus Jakarta Sans or Inter for controls and Newsreader or a serif fallback for reading and chapter titles. Use sentence case and tabular figures for comparisons. | Let prose flow while numbers line up. Check fit after fonts load and with fallbacks. |
| Shape and depth | Group by space first. Use one boundary for one decision. Reserve elevation for floating surfaces. Keep fields, focus and distinct decisions visible inside a frame. | Two outlines around Bayu’s one choice looked like two steps. |
| Icons | Use rounded line icons with accessible names. Keep visible words for consequential actions. | An arrow alone can mean either navigation or submission. |
| Motion | Show the result immediately. Animate only the detail that connects it to the previous state. | An interruption must leave the current result available. |

### Color and mood

Use one [accent family](../apps/docs/guide/palettes.md) at a time. These are identity colors for the mark and swatches. Use semantic tokens for text, fills, boundaries and focus.

| Palette | Identity color | Palette | Identity color |
| --- | --- | --- | --- |
| **Megumi** · pink, default | `#e85078` | Utaha · red | `#e03028` |
| Izumi · sky blue | `#4090d0` | Michiru · mauve | `#b878b0` |
| Eriri · yellow-green | `#c8e018` | Tomoya · indigo | `#5870f8` |

**Daylight** (`light`), **Golden Hour** (`golden`) and **Night** (`dark`) set the surrounding light. Open the documentation example in Megumi and Daylight on a fresh visit. Respect an explicit choice on return. The library’s [useTheme](../packages/svelte/src/runes/useTheme.svelte.ts) starts with `system`, which follows light or dark. Keep each surface and its foreground in the same mood, including overlays and transitions between pages.

Give status a text label and selection a visible cue distinct from focus. Measure the final foreground and background together, including hover, pressed and focused states. Require at least **4.5:1** for normal text and **3:1** for large text, essential control boundaries and focus indicators. The [Megumi primary label](home/contrast.md) measured about 4.51:1 in the blocks. Remeasure after any change to either layer.

### Layout and interaction targets

- Use a 4 px spacing grid. Start with 8 px within a group and 16 px between groups. Keep a label closer to its field than to the next group.
- Aim for 45 to 75 characters per line of prose at a line height of 1.5 when space permits. Let actions wrap before labels clip. Preserve reading order when columns stack.
- Allow 44 × 44 CSS px per touch target and 32 × 32 CSS px per pointer target. Check the entire page, including the controls around the preview.
- Show feedback within 100 ms. Delay an optional spinner by about 200 ms. Make the pending text available immediately.
- Keep the focused control visible through reflow. If it disappears, move focus to the next relevant action or result. In a modal, contain focus and return it to the opener on dismissal when possible.
- Announce each new result once. When focus moves, associate the result with the new target if a reader would otherwise miss it. Changing appearance must never repeat the announcement.

## Teach through a working example

A developer opens a chapter on the way home. There is time for one question. Why did the train wait? Expanding the passage answers it and changes `open`. Opening the focused reader answers it too, while leaving `open` alone. The difference teaches the API.

1. **Invite a first action.** Open with Story panels, both taglines and **Get started** as the primary action. Keep the working example secondary. Give the title its own readable background.
2. **Offer two ways in.** Let newcomers [find a task](home/discover.md) and returning developers search by name. Connect the block to its components. Offer a reset for empty results and restore the filtered view on Back.
3. **Explain a choice.** Let readers try the [chapter and shift handover](home/learning.md). Show the changed state beside the code. Keep direct access to the reference for readers who already know the task.
4. **Keep the task open.** Start the [contextual reference](home/reference.md) with the consequence, markup, application responsibility and defaults. Escape returns to the inspector trigger. An explicit return action focuses the unfinished task. Neither activates it.
5. **Carry the example forward.** Keep the guide, playground, copied code and starter consistent. Identify any development-only API. [Restore](home/return.md) the passage, expansion, Expression, animation, mood, palette, height and reader choice from a shared example link. Keep notes, reading status, checks, decisions and delivery attempts out of it. Opening a link must never submit work or start a download.

## Decisions and alternatives

These are two independent choices. Their letters belong to the studies. They add no new Expressions or runtime settings.

| Decision | Why | When to reconsider |
| --- | --- | --- |
| [Homepage B · Story panels](home/README.md) | The scene and promise have separate space. The reader can try the library with the title still legible. | If readers miss the setting, compare A · Opening credits. If they struggle to reach the demo, compare C · Live studio. Check mobile first because the illustration comes first. |
| [Multiple corrections B · Under each shift](home/reconcile.md) at every width | Wednesday loses an hour and Friday gains one. At a 360 px panel width, Friday’s Indonesian reason takes two lines in B and seven in A. | A · Automatic saves 39 px of height at 560 px. Revisit it if reviewers can still match both reasons to their shifts as reliably. |

**For trial.** In the [single-correction study](home/surfaces.md), try moving the reason below the total when the **table** has less than 300 px. Retest with more languages and longer reasons. For stationary reading cards and timesheets, try 16 px corners without a shadow. The current core radius remains 14 px. Keep the [motion timings](expressions.md#control-the-animation) open to testing on other components.

### From the preview to shared tokens

Start with the [core tokens](../packages/core/tokens.css). Keep the meaning of each token stable across Expressions. Use `--bless-color-accent` with `--bless-color-on-accent` for a filled action and `--bless-color-accent-text` for accent text. Check both actions together. A readable primary button can still leave the alternative hard to find.

The timesheet study measured the outline of **Return to Rina** at 1.33:1. The [preview](home/contrast.md) used `--bless-color-field-edge` and reached 3.59:1. The [Phase 12 checks](architecture.md#what-changed-for-the-reader) confirmed the shared Button in the blocks and on three standalone surfaces across all six palettes and three moods. The development component now owns the outline.

## Prove the design

Before implementation, record the person’s question, the relevant thread and the lead for each moment. Describe the four treatments and name the context supplied by the block. After implementation, record expected and observed results separately in the [pull request](../.github/pull_request_template.md).

1. Follow one successful task and one interruption through the component, block and guide. Compare the creative and professional cases. Count changes to the work separately from delivery attempts.
2. Run the [Expression checks](expressions.md#acceptance-tests) in context. Include keyboard and assistive technology, narrow and wide layouts, English and Indonesian, all palettes and moods, and interruptions with motion on and off. Identify any untested combinations.
3. For package changes, use the [migration checks](migration.md#reproduce-the-package-checks). For documentation work, use the [Phase 10 audit](home/audit.md#reproduce-the-audit). Record the actual scope and any exceptions.

**Evidence so far.** [The source inventory](migration.md#review-progress) covers 446 public Svelte components and 48 copyable blocks. The [first Phase 13 review](review.md) follows Card, Button and Alert through two interrupted decisions. The [form review](forms.md) follows nine controls through an invalid edit and a private preview. The [handoff review](handoff.md) follows a revision through menus, dialogs and a single receipt. The [records review](records.md) follows one shift through sorting, selection and comparison. The [recovery review](recovery.md) follows a failed project request through a reload and a change of mind. It checks Expression inheritance across 442 documentation examples and 48 built blocks. The [Phase 14 speech review](announcements.md) follows six studio scenarios through Orca in English and Indonesian. The [Phase 15 delivery review](delivery.md) tests what happens when a receipt stays missing. The [Phase 16 session guide](participant.md) prepares the writer, payroll, shift review and developer tasks for observation. The [Phase 17 comparison](second-week.md) gives Bayu different shifts in each layout and keeps keyboard focus on the current reason through a resize. The [Phase 18 developer review](project-download.md) checks what happens when the example changes or the developer leaves during a download. The [Phase 19 delivery comparison](receipt-order.md) varies which story comes first and what a second check reveals in each story. The [Phase 20 speech review](review-speech.md) follows Bayu as he checks each correction and finds out what still needs approval. The [Phase 21 button review](held-press.md) follows a press that starts during a delivery check and ends when retry becomes available. The remaining components and blocks still need review in context. [The audit](home/audit.md) measured 432 opening combinations across three blocks. [Keyboard and Orca checks](home/accessibility.md) covered two stories. These checks cannot tell us what someone understood.

**Final rehearsals.** [Phase 25 and the validation report](validation-report.md) trace what the writer, shift reviewer and developer can trust after an interruption. [Phase 22](stop-download.md) lets a developer stop a slow starter download and keep Friday’s settings. [Phase 23](copy-code.md) follows a blocked clipboard request through manual selection. [Phase 24](reading-mark.md) checks what the installed starter remembers after a reload.

**Revalidation.** [Phase 26.1](revalidation.md) keeps both B choices, shortens the opening on small screens and follows the keyboard from settings to the first line of the preview. [Phase 26.2](revalidation.md#phase-262--choosing-a-palette-without-color) names all six palettes and separates the active choice from keyboard focus, including in forced colors. [Phase 26.3](revalidation.md#phase-263--the-second-tap) keeps the reading action in place so a second tap can undo the first across all four Expressions. [Phase 26.4](revalidation.md#phase-264--the-missing-receipt) keeps the selected exercise and its Expressions in a link while leaving notes and decisions on the page. [Phase 26.5](revalidation.md#phase-265--before-rina-presses-send) follows Rina, Bayu and Maya to decide which details to repeat and when to show them.

**Open validation.** Run the [participant tasks](REPORT.md#what-to-test-with-people-next) with writers, reviewers and developers, including Indonesian readers and people who use assistive technology. Can they tell which draft Maya has, catch both shifts and resume the right project? Record their first answer and action before explaining the design.

## Documentation and validation studies

Read [the rediscovery report](../experiments/philosophy/REPORT.md) for the principles, [the shared architecture](architecture.md) for design tokens and Expression cues, and [the Svelte pilot](pilot/README.md) for interactive checks. [The week still says 22 hours](REPORT.md) explains the decisions from Phases 8 and 9. [The Phase 10 audit](home/audit.md) records the follow-up fixes.

To compare the studies locally, run `pnpm --filter blessing-ui build` and then `node design/home/serve.mjs` from the repository root. Open [Story panels](http://127.0.0.1:4291/#b) or [multiple corrections](http://127.0.0.1:4291/#reconcile).

Phase 8 follows a developer from the homepage to a working project.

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
