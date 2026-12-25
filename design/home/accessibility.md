# Experiment 9.14 · What did Bayu decide?

Rina corrected Friday’s hours. Her first submission failed. The second reached Bayu. He approved the week, and Orca announced “Start again as Rina.” Someone relying on that announcement could miss the approval and start over.

## Judgment

**Keep the outcome with the next action.** The status was already on screen, and the browser exposed it as a live region. In all eight initial approval and return cases, Orca’s speech output omitted the decision when focus moved to the restart button. That button now points to the decision as its accessible description.

Exchange leads because the reader needs to know who received what. Threshold distinguishes a receipt from a decision and a decision from payment. Manuscript keeps the saved draft, the corrected hours and Bayu’s note intact while a reader checks the reference.

## One frame for one decision

Bayu saw a pending summary, a waiting step and a waiting reviewer. All three described the same decision. Composition framed it twice and Dialogue placed two colored edges against each other. The keyboard checks had missed this visual problem.

The block now supplies the frame. The development version of `BlessApprovalFlow` accepts `embedded` for one step with one reviewer who matches `me`. It keeps the outcome and any submitted note and time. The note label stays visible during typing. A return lets Rina revise and resubmit her hours, so the preview uses a neutral secondary action. Other reviewers, multiple steps and standalone uses keep the full list.

Compare [Continuity](http://127.0.0.1:4291/#timesheet), [Composition](http://127.0.0.1:4291/?expression=composition#timesheet), [Dialogue](http://127.0.0.1:4291/?expression=dialogue#timesheet) and [Narration](http://127.0.0.1:4291/?expression=narration#timesheet). These links preserve the application Expression only. Notes and decisions stay out of the URL.

## Try it with the keyboard

Run `node design/home/serve.mjs`. Use Tab to move through the controls and Enter to activate a button.

1. In [Chapter](http://127.0.0.1:4291/#chapter), leave **Reply fails** selected and choose **Decline and reply**. The same button becomes **Retry reply**. The status says revision 4 stayed unchanged. Tab to **Inspect Diff**.
2. In the dialog, press Shift+Tab from **Close** to reach the return button. Tab goes back to **Close**. Tab once more to read the example and press End to scroll. Escape returns to **Inspect Diff**. Reopen the dialog and use its return button to resume the retry.
3. In [Correction](http://127.0.0.1:4291/#correction), choose **Save and submit**, **Retry submission**, then **Review as Bayu**. Type a note. Open **Inspect ApprovalFlow** and use **Return to note**. The note should survive.
4. Approve the hours or return them to Rina. Focus moves to **Start again as Rina**. Check that the decision explains what still needs to happen.

Repeat with another Expression or choose Bahasa Indonesia under **Block language**. The documentation controls and reference remain in English.

## What changed

| Interruption | Before | After |
| --- | --- | --- |
| Opening a story | The page title identified the homepage study. | Each page names the task. |
| Declining Maya’s edit | Replacing the focused button could produce the same failure twice. | The chosen button keeps its identity as its action changes. |
| Opening the API | Initial focus could land on an unmarked panel. Tabbing past the ends could leave the dialog. | Focus starts on Close and cycles in both directions. Escape and the return button have different destinations. |
| Reopening immediately | A delayed close event could dismiss a newly reopened dialog. | The shared Svelte modal ignores stale close events while open. |
| Finishing review | Orca could omit approval or return. | The focused restart button describes the result using the existing status. |

## Evidence

The Chromium keyboard test exercises four Expressions in both stories at 320 × 600 with forced colors and 1280 × 600 with normal colors. Reduced motion is on in both. All 16 journeys and 32 dialog round trips passed. The test checks keyboard order, focus outlines, viewport bounds, action counts and the saved note. The [motion study](motion.md) covers changing motion preferences during an animation.

The screen reader test uses Orca 51.2 and a headed Chromium browser on an isolated Linux desktop. For each Expression in English and Indonesian it triggers a failure and a successful retry in both stories, then an approval or return in payroll. The choices alternate across Expressions. That gives 16 chapter results and 24 payroll results. The test counts the full changed status in Orca’s speech output during the 800 ms after each action.

After the fixes, **two complete runs each recorded all 40 expected results exactly once**. One additional launch timed out before the first story loaded while other tests were rebuilding the preview dependencies. The repeat ran independently with a longer page setup timeout and the same 800 ms observation window.

The shared modal regression test simulates a delayed close event after reopening. All 84 tests in the modal and component Expression suites passed.

After the visual changes, all eight Blessing Agent layout scans passed at 360 and 1440 px across the four Expressions. The state audit covered changing Expression, reloading, inspecting the API and approving the correction. It reported no faults in that recording. The contrast check passed 432 opening layouts. The lowest measured primary label contrast in the review was 4.51:1 with Megumi. A fresh Orca run recorded each of the 40 results once.

Run the browser checks from the repository root.

```sh
node design/home/check-timesheet.mjs
node design/home/check-contrast.mjs
node design/home/check-keyboard.mjs
node design/home/check-reference.mjs
node design/home/check-motion.mjs
```

For the Orca check, use a dedicated desktop session with a fresh debug log. A screen reader log can contain text from other applications. Keep it private. Start Orca in one terminal and run the second command in another terminal on that desktop. Use the same log path in both.

```sh
orca --debug-file="$XDG_RUNTIME_DIR/blessing-orca.log"
ORCA_DEBUG_LOG="$XDG_RUNTIME_DIR/blessing-orca.log" node design/home/check-announcements.mjs
```

The run captures text generated for speech. It does not verify playback, pronunciation, comprehension, other screen readers or announcements outside the observation window. Human listening and usability trials remain open.
