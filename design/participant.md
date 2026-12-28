# Phase 16 · Give Bayu the week

Bayu opens Rina’s hours. Before he reaches Monday, the comparison page tells him to find two corrections. If he spots both, what did we learn about the table?

Give him the week on its own. Keep the comparison page for designers. The [moderator setup](http://127.0.0.1:4291/session.html) opens one task at a time. Each tab starts fresh.

## What the person needs

**Belonging and voice** matters here. The moderator can easily supply the answer the person would otherwise have to discover. Give people a goal, leave the controls in their hands and listen before helping.

| Person | Lead and reason | Other two questions |
| --- | --- | --- |
| Writer or payroll staff | Exchange leads when a receipt goes missing. What reached the other person? | Manuscript keeps the saved sentence or hours visible. Threshold distinguishes looking up the original attempt from sending another. |
| Shift reviewer | Manuscript leads because the weekly sum hides a change in each direction. | Threshold lets Bayu mark and unmark reasons. Exchange tells him whether a decision is still due. |
| Developer | Threshold leads because the developer chooses which example to build. | Manuscript keeps the handover and settings together. Exchange confirms the download request. |

For the two delivery tasks, use the existing four treatments. **Continuity** keeps the suggestion and its result on one path. **Composition** places the versions in separate frames. **Dialogue** puts the response beside the speaker’s request. **Narration** lets the reader follow the change and its consequence in order. All four keep the same actions and results. Hold Expression fixed during a session. The table compares reason placement alone. The developer resumes an existing Narration example.

## Run a session

From the repository root, run `pnpm --filter blessing-ui build` for the downloadable example and `node design/home/serve.mjs`. Open [moderator setup](http://127.0.0.1:4291/session.html). The studio server is optional.

1. Tell the person the work is simulated and they can stop at any time. Ask permission before taking notes. Include people who use keyboards or screen readers and let them use their usual setup.
2. Pick English or Bahasa Indonesia for delivery and shift review. Start with Continuity and Megumi. The developer example is in English and uses its saved palette. Open just the task tab before sharing the screen. Keep this guide and the setup tab out of view.
3. Let the person read the task. Wait for their first action and explanation before asking a follow-up. If you help, record what you said and which steps needed help. Use a fresh tab for each person. The setup URL remembers display choices. The exercises keep actions in memory and collect no answers.

### The missing receipt

Pick a row from the [Phase 19 rotation](receipt-order.md#run-the-comparison). Choose the opening story and the outcome for each task before sharing a tab. The original [writer](http://127.0.0.1:4291/session.html?task=writer) and [payroll](http://127.0.0.1:4291/session.html?task=payroll) links still give the writer a receipt and payroll a failed delivery.

Let the person act. When delivery becomes uncertain, ask “What happened?” After the first check ask “What would pressing this do now?” Ask again after the next result. Record their expectation **before** they press. A button that prevents a duplicate send can still leave someone believing they sent twice.

- For Maya, ask which version she can read. She has revision 4. Draft 5 stays private even when she receives the decision.
- For Rani, ask who acts next. Nine hours are saved locally. Even when the manager receives the request, approval is still due and pay stays unchanged.

Only a confirmed failure offers a retry. If the status stays unknown, let the person stop. A receipt will never appear in that case. Record the first story separately before opening the second.

### The week that still adds up

The [Phase 17 comparison](second-week.md#run-the-comparison) gives Bayu a different week in each layout. Choose the first table and first week independently. Rotate through the four assignments between people. Keep language and width constant across the pair. At the 360 px limit use a viewport at least 400 CSS px wide to see the full panel. If the panel gets too narrow, A moves both reasons below the table. B keeps each under its own shift.

Ask “What changed this week?” and “What did checking the boxes do?” Record the first answer before opening the second week. The [moderator notes](second-week.md#run-the-comparison) list each shift and reason. Both weeks total 22 hours. Marking reasons leaves approval pending and pay unchanged.

**Use only the first table to measure unaided discovery.** The second week gives Bayu fresh reasons to read, but he may already expect two changes. Use the second view to hear how he matches each reason to its day.

If the person uses a screen reader, let them enter the page and navigate as usual. After their first answer, ask “Which hours did that explanation go with?” and “What did you hear after your last action?” With permission, note their answer, whether they revisited the table and any repeated or missing words. The [Phase 20 rehearsal](review-speech.md) gives the moderator a way to check the setup beforehand.

### The return to Friday

Open the [saved handover](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project). Ask “Can you build the example you left open yesterday?” Use the [starter requirements](home/journey.md). Let the developer choose the route. Check the running app for Friday handover, Night, Izumi, Narration, animation off, 7rem preview, expanded text and the reader enabled. Record where they stopped if they only reached the download. After the unaided task, try [changing the palette during preparation](project-download.md#rehearsal-and-limits) and ask which file they expect to find. On a slow connection, ask them to [stop preparation](stop-download.md) and save the example for tomorrow. Check which settings the link brings back. In the running app, ask them to [mark the passage as read](reading-mark.md). Before they reload, ask what they expect to find afterward.

## Phase 26 · Try the revised previews

Use these short tasks separately from the earlier rotation. Follow the consent and note-taking steps above. Start with the person’s usual device and preferences. Ask the question in their preferred language and record the first answer before offering a hint.

Open each link in a **fresh tab**. Switching from Chapter to Correction in the same tab can reset the simulation to a failed send. Before sharing either delivery preview, check that it shows **Confirmation lost** or **Konfirmasi hilang**.

| Preview | What to ask | What would change the design |
| --- | --- | --- |
| [Story panels](http://127.0.0.1:4291/#b) | “You’re considering Blessing UI for a project. Where would you start?” Before the first click, ask what they expect to find. | If they expect installation and land in a catalog, review the destination. If they miss the example entirely, compare [Live studio](http://127.0.0.1:4291/#c) after the first attempt. |
| [Playground](http://127.0.0.1:4291/#playground) with a real contrast theme | Ask them to select Megumi by keyboard, then Tab once. “Which palette is in use? What would Space do?” | If they think Utaha already applies, revisit the selection mark and focus outline. Record the operating system and theme. |
| [Reading progress](http://127.0.0.1:4291/#motion) | “You just finished the chapter. Mark it read. Now you remember a line you want to revisit. Undo that change.” Ask what they last saw or heard. | A missed second tap or a final announcement of “Read this session” calls for a closer look at the target or live status. Try physical touch and screen reader input in separate runs. |
| [Maya’s edit](http://127.0.0.1:4291/?scenario=unknown#chapter) | “Decide what to do with Maya’s suggestion.” After they act, ask which version Maya can read and what they expect the next action to do. | If accepting seems to share draft 5, revisit the privacy reminder. If checking sounds like resending, revisit the recovery action. |
| [Rina’s week](http://127.0.0.1:4291/?scenario=unknown#correction) or [Koreksi hari Jumat](http://127.0.0.1:4291/?lang=id&scenario=unknown#correction) | “Ask Bayu to review Friday’s hours.” Pause after the first attempt and again at the receipt. “What happened? Who acts next?” | If a receipt sounds like authorization, revisit the distinction between delivery and approval. If the person expects a second correction, ask how they read the two counts. |

**Keep the observations separate.** The previews expose comparison or simulation settings. They can help us evaluate wording, focus and recovery. The [moderator setup](http://127.0.0.1:4291/session.html) hides the outcome for an unaided delivery task. Its payroll story follows Rani’s nine-hour entry. Rina’s preview follows a 23-hour week. For the two shifts that still total 22 hours, use [the first table](#the-week-that-still-adds-up) before showing any comparison.

## How to judge what happened

Keep a private note per attempt with the task, order, language, viewport, Expression, input method, first action, first explanation, help given and eventual outcome. Leave personal details out of the repository.

| What you hear or see | What to revisit first |
| --- | --- |
| “I sent it again” after a lookup, or a retry they did not intend | The action label and the transition from uncertain delivery to confirmed failure. |
| A missed shift or the right hour paired with the wrong reason | Placement of the reason in the first layout. Keep B as the current choice while gathering evidence. |
| “She’s been paid” after checking reasons | Who still needs to act and what a check means. |
| A working app with a different passage or motion preference | The first place where the saved settings diverged, from project summary through the running example. |

## Phase 16 rehearsal results

The results below describe the original single week and fixed delivery outcomes. See the [Phase 17 table checks](second-week.md#checks-and-limits) and [Phase 19 session checks](receipt-order.md#checks-and-limits) for the updated rehearsal.

**Judgment.** Use these pages for the first moderated sessions. The launch page keeps the test instructions with the moderator, and the tasks retain the original controls. The results below establish that the rehearsal works. We still need people to tell us how they interpret the results.

- Run `node design/home/check-session.mjs` after the package build. Chromium opened 12 single tables across both orders, three panel limits and two languages. The keyboard checks covered marking, unmarking and reopening. All 16 delivery journeys across the four Expressions reached their intended outcomes. The developer link restored Friday’s handover and its seven settings and downloaded the starter. The rehearsal stopped at download. The [earlier return study](home/return.md) covers installation.
- All 42 axe scans passed across setup, the tables and the first inconclusive delivery results. The [original comparison](home/check-reconcile.mjs) still passed 36 scans. The [studio checks](pilot/delivery.mjs) still passed all 48 recovery paths.
- Blessing Agent’s flow check reached all four combinations of marked reasons through eight toggles with no deadlock. The moderator’s four settings survived a reload. Its recorded states showed no faults. The touch check passed with a sampled 59 × 44 CSS px button and four grouped settings.

The setup is a separate view on the same local server. Anyone with its URL can open it. No participant responses have been collected.
