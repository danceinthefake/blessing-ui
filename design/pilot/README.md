# Expression studio

**Phase 6 · Svelte pilot** · [Open the studio](http://127.0.0.1:4290/) · [Design specification](../README.md) · [Architecture](../architecture.md)

Maya asks for one word. A writer adds it, saves the sentence, and loses the connection. The writer needs to know which part of the work to repeat.

The [Phase 7 migration](../migration.md) connects this pilot to BlessCard, BlessButton, and BlessAlert in the Svelte package source. The [Phase 13 review](../review.md) follows these components through a failed save, a failed delivery and a lost receipt. The pilot holds the examples in memory. Refreshing the page clears all six scenarios. No message or payroll request leaves the browser.

## Follow the reply

From the repository root, run `node design/pilot/serve.mjs`. Open the [local preview](http://127.0.0.1:4290/).

1. In **Chapter review**, select **Apply and reply**. Wait for the failed delivery.
2. Select **Narration** at the top. Set **Section** to Composition and **Reply control** to Dialogue.
3. Open **Pilot API reference**. Escape returns to its trigger. Open it again and select **Back to example** to focus **Retry reply**.
4. Select **Retry reply**. Look for one save and two delivery attempts. Maya still has revision 4.
5. Switch to **Payroll**. Save and submit the correction. Retry the request. The manager still needs to approve it.
6. Return to **Chapter review**. The earlier receipt remains in place.

Use **Reset** to try another interruption. **Receipt lost** simulates a successful delivery with a missing response. **Check delivery** reads the original result without a second attempt. **Save fails** stops the first local save. Declining an edit skips that save.

## When a check leaves the question open

1. Choose **Late receipt** under **Simulation**. Apply the edit and choose **Check delivery**. The first check finds no receipt. Change Expression or visit Payroll and return. Choose **Check delivery again**. Maya received the reply. The counters show one save, one attempt and two checks.
2. In Payroll, choose **Late failure**. Submit the correction and check twice. The second check establishes that the manager never received it. Only **Retry request** sends a second time.
3. Reset and try **Status unavailable**. Check as often as you like. The saved hours remain visible and the attempt count stays at one. Reset clears the local example.

The [Phase 15 findings](../delivery.md) explain what the three outcomes tell us about retrying.

## Correct a time sheet

1. Select **Correction**. Select **Preview correction** with the original 25 hours.
2. Read the range error. Change the Expression. The control keeps the original value and the error.
3. Enter **9**. Keep **Incorrect total** and check **I checked the hours against the shift.**
4. Choose the recipient with the arrow keys. Write a note. Preview the correction. The preview names the recipient and keeps the note private.
5. Turn on **Include note in preview**. Preview again to read the note with the corrected hours.
6. Change **9** to **8**. The preview disappears and the check clears. Try to preview again. Focus returns to the checkbox. Restore **9** and check it again. Your recipient and note are still there.

Read the [Phase 13.2 findings](../forms.md) for the reason behind the second check and the contrast measurements.

The [form exercise](forms.mjs) switches Expressions programmatically to isolate the effect on focus and text selection. Clicking an Expression button in the studio gives that button focus. The exercise also tests keyboard selection and both languages at 260, 460, and 1280 px.

## Hand off a revision

1. Select **Handoff**. Open **Receipt** before sending. Choose **Review the copy** to return.
2. Focus **Choose editor**. Press Up Arrow to highlight Rani, then Escape. Maya remains the recipient.
3. Choose Rani with Up Arrow and Enter. Set **Section** to Composition and **Preview dialog** to Dialogue.
4. Open **Version history**. Find the word *last* in draft 5. Close the drawer and open **Preview copy**. Only the earlier sentence appears. The footer button keeps Composition.
5. Press Escape. Open **What gets shared?** and press Shift+Tab. The explanation closes and focus returns to **Send revision 4**.
6. Open the confirmation and cancel once. Repeat and select **Send copy**. The receipt names Rani and quotes the sentence. Approval is still pending.
7. Choose **Review the copy**. You can inspect the copy again. To try another editor, open **Receipt** and choose **Reset simulation**.

Read the [Phase 13.3 findings](../handoff.md) for the keyboard fixes and the contrast measurements.

The [navigation exercise](navigation.mjs) changes the Expression programmatically while a menu or dialog holds focus. This isolates the effect of a style change. In normal use, close the dialog before using the studio controls.

## Find the extra hour

1. Open **Records**. Activate **Logged (h)** twice to bring the longest shift to the top.
2. Select **17 May**. Read the difference of **+1 h** and the request to check with Rina.
3. Change **Section** to Composition and **Chart** to Dialogue. The selected day stays first in the table and second in the chart.
4. Choose **Select all dates**. The total changes to 23 hours against 22 planned. The request to check 17 May stays first.
5. Clear **17 May**. The two remaining shifts match their plan of 14 hours. The difference falls to **0 h**. The chart still shows all three shifts.
6. Select all dates again, then clear all. The comparison prompt returns.

Read the [Phase 13.4 findings](../records.md) for the contrast results and why selection changes only the comparison.

The [records exercise](records.mjs) checks keyboard selection, sort direction, chart units, independent motion and the narrow layout in English and Indonesian.

## Recover a project list

1. Select **Block**. The team’s project list timed out. How many projects are there? The message leaves that question open.
2. Set **Section** to Dialogue and **Outer card** to Composition. Turn the card’s **Motion override** off.
3. Activate **Reload projects** with Enter. The wait and the three project names share the same region. The block keeps Dialogue and its own motion setting.
4. Choose **Error** and reload again. Move focus to a preview button while waiting. When the projects arrive, focus stays where you put it.
5. Repeat the reload and choose **Empty** immediately. This time the empty preview stays on screen. Select **Loading** to inspect the placeholders for as long as you like.

Under **Appearance**, switch the scene language to Indonesian and repeat with **Gagal**, **Muat ulang proyek** and **Kosong**. The [Phase 13.5 findings](../recovery.md) explain why the timeout and the empty result need separate messages.

The studio uses the [copyable block](../../apps/docs/blocks/states/index.svelte) with a [source entry](block-api.ts) so it shares the pilot's context. The separate [package check](block-ssr.mjs) runs against the built distribution after `pnpm --filter blessing-ui build`.

## What leads the interaction?

**Manuscript** leads while the writer compares the sentences. In payroll, a row keeps June 16 beside the original and proposed hours. **Threshold** leads before the choice because the audience matters. Maya receives only the decision. The manager receives a correction for approval.

After delivery fails, **Exchange** leads. A receipt must distinguish the saved work from the message. Manuscript keeps the original reference visible. Threshold limits the retry to the message.

These decisions follow two of the [six threads](../../DESIGN-LANGUAGE.md#the-six-threads) in particular. Belonging and voice gives the writer the final say. Possibility and commitment requires evidence before the interface reports delivery.

## Compare the treatments

Under **Appearance**, hide artwork and try flat, square panels. Switch off application animation. The Expression must still be visible in the layout.

| Expression | What to look for | Judgment |
| --- | --- | --- |
| Continuity | A line connects the request, comparison, and result. A point moves on each change. | Keep as the pilot default. It keeps one reading path through both tasks. |
| Composition | Frames separate the two sentences. A divider separates the hours. Edges close around the result. | Use when the difference matters most. Stack the panels on a narrow screen. |
| Dialogue | The request and reply sit on opposite sides. The action and answer receive emphasis in sequence. | Use for handoffs. Keep numeric columns aligned inside the exchange. |
| Narration | The two sentences run together in reading order. A line traces the response. | Use for reading. Preserve the payroll table so people can compare the figures. |

The component override targets the control named in the sidebar for the active scenario. Select **Inherit** to restore the section choice. The motion override affects the Expression cue. A pending button still identifies work in progress.

The [scene](Scene.svelte) owns the simulated request. The [reply control](Reply.svelte) presents the result. The [application](App.svelte) supplies the initial context and the two dialogs. The released version 0.16.0 stays unchanged.

## Reproduce the review

Run these commands from the repository root after installing workspace dependencies and Playwright Chromium.

```sh
node design/pilot/check.mjs
packages/svelte/node_modules/.bin/svelte-check --tsconfig design/pilot/tsconfig.json
node design/pilot/interaction.mjs
node design/pilot/review.mjs
node design/pilot/delivery.mjs
node design/pilot/forms.mjs
node design/pilot/navigation.mjs
node design/pilot/records.mjs
node design/pilot/records-ssr.mjs
node design/pilot/blocks.mjs
node design/migration.mjs --remaining
node design/pilot/inventory.mjs
pnpm --filter blessing-ui build
node design/pilot/block-ssr.mjs
```

The [browser exercise](interaction.mjs) covers server HTML, hydration, focus return, keyboard activation, recovery, scope changes, and motion. It tests English and Indonesian scene content at 260 and 460 px. The studio controls stay in English.

One rendered test caught a problem that isolated token tests missed. The Eriri action label reached only 3.78:1 on hover in Night. The development button now keeps the original fill on hover. The studio limits its own hover color to its controls.

## Check the announcements

The [Phase 14 findings](../announcements.md) follow the six scenarios in English and Indonesian with each Expression. The [Orca exercise](announcements.mjs) needs a dedicated Linux desktop session with AT-SPI, a window manager and Orca running with debug logging. Keep other apps out of that session. The log can contain private text. Use the sample data and keep the file outside the repository.

Start Orca with `orca --debug-file="$ORCA_DEBUG_LOG"` after setting `ORCA_DEBUG_LOG` to a new temporary file. From the same desktop session run `node design/pilot/announcements.mjs` with that variable exported. Set `CHROMIUM_PATH` if using a separate Chromium executable. Leave the test windows in the foreground. The script starts its own server, opens a fresh browser for each trial and reads new `SPEECH OUTPUT` entries. A reload in the same tab sometimes lost focus announcements during setup. Stop the test instance of Orca and remove its temporary log after the run.

Run `node design/pilot/announcements.mjs --delivery` in the same setup for the separate late receipt and late failure exercise.

Automated scans cover the review state across palettes, moods, and Expressions. The speech check measures generated phrases in one screen reader. Test with participants before adopting a default across the library. Ask which version Maya has, what the manager approved, and what a retry changes.
