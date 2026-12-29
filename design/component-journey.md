# From a first Button to the component reference

The reader marked a chapter as read on the [installation page](install-journey.md). Now they want to change how the action looks and reuse it in their own app. A second developer needs to prevent a double save on a timesheet.

## What leads each moment

| Moment | Lead and reason | Supporting roles |
| --- | --- | --- |
| Try a Button | Threshold lets the reader make one reversible change. | Manuscript keeps the chapter visible. Exchange changes the status and action label together. |
| Customize and copy | Manuscript pairs the chosen size and variant with runnable Svelte. | Threshold separates presentation from reading progress. Exchange confirms copying or selects the text for manual copying. |
| Save hours | Exchange distinguishes waiting from a local result. | Manuscript keeps the hours and destination visible. Threshold prevents another save until the first finishes. |
| Look up a prop | Manuscript puts the name, type and default together. | Threshold takes an experienced reader directly to the API. Exchange gives a route back to the example. |

The [six threads](README.md#from-six-threads-to-one-design-language) shape this sequence. **Consumer becoming creator** ties the example to the source. **Art and love** keeps the chapter title intact when the reader changes its status. **Possibility and commitment** separates an undoable choice from a pending save. **Archetype and authenticity** keeps a local save distinct from a reviewer's approval. **Belonging and voice** gives both languages their own chapter and timesheet code. **Comparison and self-worth** lets readers compare treatments on the same work, without scoring them.

The component inherits the site Expression. Continuity holds the subject steady, Composition frames the action, Dialogue pairs choice and response, and Narration follows the line of text. The label and result carry the same information when motion is off.

## Button evidence

Paired production builds against d4c6e8e8, Chromium, fresh Daylight, first visit. Distances measure the bottom of the first action from the top of the viewport. Overflow measures the expanded example's preformatted text. These are single local observations.

| Viewport | First action before → after | Source overflow before → after |
| --- | --- | --- |
| 320 × 640, touch | 1455 → 377 px | 416 → 0 px |
| 360 × 640, touch | 1314 → 377 px | 376 → 0 px |
| 768 × 840, touch | 850 → 389 px | 0 → 0 px |
| 1366 × 840, pointer | 842 → 385 px | 0 → 0 px |

The Blessing UX layout check found no faults at the two extremes. It flagged the shared type scale and repeated Snippet type for review. Keep the snippet type next to each name for lookup. The state trace still caught a desktop text shift (0.050, previously 0.186). The desktop page delivered about 4 KB more gzipped HTML, JS and CSS in this first pass. The reference pass will revisit the navigation cost.

A held pointer exposed a shared defect. In Night, the hover fill won while the label switched to pressed ink. Press now owns both colors together. The packed Button consumer used 1,672 B JS and 4,427 B CSS gzip. The full import used 404,894 B JS and 89,912 B CSS. Both passed the existing budgets.

The Button checks in [the browser suite](../e2e/components.mjs) passed in Chromium, Firefox and WebKit. The two phone pages passed automated axe checks in all three moods after removing inert sidebar buttons. The 18 chapter variants and two draft examples type-checked against blessing-ui 0.16.0. This covers simulated input and rendered outcomes. A reader still needs to try predicting what Undo changes and where the draft lives.
