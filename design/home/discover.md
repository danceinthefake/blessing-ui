# Experiment 8.2 · Finding the right part

A payroll reviewer knows she needs to approve a longer shift. A developer already knows the component is called ApprovalFlow. How quickly can both find the same guide?

Run `node design/home/serve.mjs` and open [Explore](http://127.0.0.1:4291/#explore). Story panels supplies the illustration, typography and navigation. The [homepage studies](README.md) remain available through the logo.

## Follow two routes

| Start | Try | What to watch |
| --- | --- | --- |
| [Explore](http://127.0.0.1:4291/#explore) | Choose **Approve hours**, open Timesheet, then ApprovalFlow. | Does the example explain who acts next? Go Back and check the same block is still there. |
| [Components](http://127.0.0.1:4291/#components) | Press **/** and type `ApprovalFlow`. Open the result and follow Timesheet. | Can a developer recognize the right control by name and see it in context? |
| [Blocks](http://127.0.0.1:4291/#blocks) | Filter by Work. Search for a name that has no matches. Reset, then open a block. | Can the reader recover and return to the result with Escape? |

**Judgment.** Keep both entry points for the next study. A task gives newcomers vocabulary. An exact name saves returning developers a detour. The four tasks cover publishing, timesheets, appointments and failed requests. The catalog provides access beyond those examples. This judgment still needs participant feedback.

## Design review

**Consumer becoming creator** leads the journey. Readers can take apart a working example and find a reusable component. **Archetype and authenticity** keeps the role specific to the task. **Art and love** preserves the work when a reader pauses. **Possibility and commitment** distinguishes choosing a time from confirming the booking. **Belonging and voice** keeps both discovery routes available. **Comparison and self-worth** directs attention to the job each part does.

Manuscript leads while scanning the task and its example. Threshold leads when choosing between a component and the whole block. Exchange leads when the search finds nothing. Reset clears both filters and returns focus to search.

Navigation stays consistent across Expressions. The homepage demo retains Continuity, Composition, Dialogue and Narration. Catalog thumbnails are static snapshots. A future component page can keep the example in view, frame the alternatives, pair a prompt with a reply or walk through the outcome in reading order.

## Evidence and limits

The [catalog](catalog.ts) reads the documentation groups and each block's metadata. Multiple exports can share one result. The 446 public names map to 440 component entries, including the local [BlessExcerpt guide](learning.md) from Experiment 8.3. There are 48 blocks. The other guide links open the published site in a separate tab.

Run `node design/home/discover.mjs` for export lookup, local file checks, task connections, keyboard navigation, dialog return, pagination and 24 accessibility scans. Run `node design/home/check.mjs` for the 36 homepage cases. These checks do not validate the deployed links or establish how quickly people can find an answer.
