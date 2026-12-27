# Phase 25 · The choice that came after the wait

**Ready for moderated sessions.** Keep **Story panels** as the homepage and **Under each shift** as the default for multiple corrections. Both leave the reason for a decision close to the action. Keep the [other layouts available](README.md#decisions-and-alternatives) so a first-time reader can challenge that judgment.

## The writer’s finger was already down

Maya’s receipt was missing. The writer pressed **Checking…**. Before they lifted their finger, the check failed and the button changed to **Retry reply**. The browser saw a click. The writer had never chosen to send another message.

Rani could do the same thing while checking whether her hours had reached her manager. That is where **For Everyone** changed the design. The consequence followed the control into another profession. Fixing a single story would leave the next one exposed.

**[Phase 21](held-press.md) · Require a fresh press.** A press begun while the action is unavailable cannot authorize the next action. Keep the result visible. A deliberate retry delivers the work already saved. This is where Threshold leads.

## Friday can wait

A developer found Rina’s handover in the guide and chose Narration. The download stalled. They wanted to finish tomorrow. Changing the example would interrupt preparation, but they had just finished choosing it.

**[Phase 22](stop-download.md) · Let them stop.** Cancel ends the wait, preserves the summary and returns focus when necessary. The developer can copy a link to the same settings. Once the browser starts a download, it owns the file.

**[Phase 23](copy-code.md) · Give them a working second step.** On a locked-down browser, “Copy manually” used to ask the same permission again. Now the developer can select the complete example and use the device’s Copy command. A delayed answer about the chapter cannot claim success for Friday. Exchange leads because the developer needs an honest account of what happened.

**[Phase 24](reading-mark.md) · Say what survives.** The bookmark remembers the example. The downloaded app starts from that example on each reload. A reader’s mark lasts only until reload. Manuscript keeps the passage recognizable, and the app explains the shorter lifetime of the mark before the reader acts.

This is the test for **Told like a Story** across Continuity, Composition, Dialogue and Narration. After the interruption, can the person still tell what happened and decide what comes next?

## Two previews, one failure

The records check once received a Vite error page while the guide was running. The records check passed in isolation. A [side-by-side check](check-previews.mjs) then found one shared dependency cache for three configurations. Their package aliases and dependency settings differ. Rebuilding one cache could invalidate the others.

**Keep separate caches for the guide, studio and inventory.** All three now start together. The guide and studio both reload with the inventory server open. The records check also passed while the homepage checks were running.

## What the checks established

| Question | Evidence from this round | Judgment |
| --- | --- | --- |
| Does Expression reach the library? | 446 public Svelte components wired. 439 documentation examples checked on the server and three after mounting. 44 blocks checked on the server and four after mounting. | Keep one inheritance chain with independent motion control. These checks establish propagation. Each component still needs judgment in its own task. |
| Does the underlying behavior hold? | 85 core tests and 163 Svelte tests passed. The package built and passed strict package lint. Both preview type checks returned zero errors and warnings. | Keep the shared press guard. The change needs no new public option. |
| Does a held press start the next action? | 48 mouse and 48 emulated touch cases in Chromium plus 48 mouse cases in Firefox. Fresh presses still worked. | Keep the result until a deliberate action. Check physical touch devices separately. |
| Can someone recover from a failed handoff? | 48 bilingual delivery paths in the studio. The session rehearsal covered 18 assignments, 24 table views, 48 delivery journeys, one handover download and 114 axe scans. | The moderator can vary task order and outcome. Only a participant can tell us whether the receipt and approval distinction was clear. |
| Can a developer leave and return? | 3,456 settings round trips. Chromium and Firefox each handled 14 delayed project actions, three blocked copies and four stale clipboard replies. | Keep explicit cancellation and selection. A browser can still complete an earlier clipboard write. |
| Do the examples run outside the preview? | Four archives installed and built independently. Each excerpt matched the copied text. The project and installed apps passed 36 axe scans in Chromium. | Keep the bundled development package for this study. The public 0.16.0 package lacks the Expression provider. |

The pilot also passed its form, navigation, records, block, keyboard and motion checks. The documentation preview passed 36 homepage layouts, 5,832 standalone button contrast samples, 16 keyboard journeys and 32 dialog round trips. The [copy review](copy-code.md#evidence) records visual findings outside the changed controls, including playground spacing and the homepage artwork. Automated scans cannot establish comprehension or replace assistive technology testing.

## Reproduce the results

Use Node.js 26, pnpm, tar and the Playwright Chromium and Firefox browsers. From the repository root, run the [pilot review](pilot/README.md#reproduce-the-review) and the following focused checks. The installed project journey needs access to the packages or a populated cache.

```sh
pnpm --filter @blessing-ui/core test
pnpm --filter blessing-ui test
pnpm --filter blessing-ui build
pnpm lint:package
packages/svelte/node_modules/.bin/svelte-check --tsconfig design/home/tsconfig.json
node design/check-previews.mjs
for study in check check-views check-keyboard check-button learning playground \
  check-links check-session check-reconcile check-held-press check-download check-copy journey
do
  node "design/home/$study.mjs" || exit 1
done
for study in check-held-press check-download check-copy
do
  node "design/home/$study.mjs" --firefox || exit 1
done
```

## The next evidence comes from people

Start the [moderator setup](http://127.0.0.1:4291/session.html) using the [session guide](participant.md). Give the writer or payroll staff member a missing receipt. Give the shift reviewer one week without announcing how many changes it contains. Let the developer return to [Friday](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project) and predict what reloading will do.

Record the first unaided answer and action. Revisit the action wording if people confuse checking with sending. Reopen the layout choice if people miss a shift or attach its reason to the wrong day. Revisit the handoff if a developer builds the wrong example. Include Indonesian speakers, keyboard and screen reader users, and people using physical touch devices.

This closes the automated rehearsal. No participant responses were collected. A release decision and the remaining individual component and block reviews stay open.
