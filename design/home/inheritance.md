# Experiment 9.7 · One reply, three levels

The writer accepts Maya’s edit. Draft 5 is saved and the reply is in flight. A developer wants to try a different frame for the comparison. Will changing the Expression send another reply?

## Judgment

Keep one chain. Show the three resolved values together when an override is active and let the developer clear each override with **Inherit**. A person comparing two settings can see which choice won while the unfinished task stays on screen.

| Application | Section | Diff choice | Diff shows | Reply button shows |
| --- | --- | --- | --- | --- |
| Narration | Inherit | Inherit | Narration | Narration |
| Narration | Composition | Inherit | Composition | Composition |
| Narration | Composition | Dialogue | Dialogue | Composition |
| Narration | Continuity | Dialogue | Dialogue | Continuity |
| Narration | Continuity | Inherit | Continuity | Continuity |
| Narration | Inherit | Inherit | Narration | Narration |

## Try it

Run `node design/home/serve.mjs` and open [Chapter](http://127.0.0.1:4291/#chapter).

1. Choose **Hold reply** under **Simulate** and press **Apply and reply**. Look for one edit and one attempt.
2. Choose **Narration** in the top Expression selector. Open **Expression inheritance**. Follow the table, changing Section and Diff. Compare the Diff frame with the reply button.
3. Press **Finish delivery**. Maya receives the original decision. The attempt count stays at one.
4. Open [Timesheet](http://127.0.0.1:4291/#timesheet) in the same tab. Type a note and try the same choices for ApprovalFlow. Check the note before deciding.

Manuscript keeps the draft and the comparison identifiable. Threshold separates trying a presentation from committing a decision. Exchange leads during delivery. A pending message names the unfinished work and the action that completes it.

## How it works

The homepage and the three block examples share the application provider. Each block supplies its own section provider. A component override applies only to the selected Diff, submission Button or ApprovalFlow. Rina’s Button and Bayu’s ApprovalFlow remember separate choices through the handoff. Buttons inside ApprovalFlow still read the section provider. The chain uses the package’s Expression resolver.

The application choice survives navigation within the preview. Since [Phase 26.4](../revalidation.md#phase-264--the-missing-receipt), a block link also remembers its section and component overrides. Opening another example leaves those overrides behind. Back or reload restores the settings and starts the exercise afresh. Choose **Inherit** to remove an override. A fresh link without an Expression starts in Continuity. The held reply uses a local promise that waits for the simulation control. No request leaves the page.

## Evidence

Run `node design/home/check-inheritance.mjs`. Chromium checked 72 states across three blocks and all four application defaults, with 12 axe scans. The component stayed mounted, the status text had no mutations, and the note survived. Accepting produced one edit and one attempt. Declining produced zero edits and one attempt. Both completed through the original held reply.

The checks exercise local state and rendered accessibility attributes. They cannot establish production delivery guarantees or what a screen reader announces.
