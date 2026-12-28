# Phase 13.4 · Find the extra hour

Rina logged 23 hours against a 22-hour schedule. Select all three days in [Records](pilot/README.md#find-the-extra-hour) and the difference reads **+1 h**. Clear 17 May and it falls to **0 h**. Where did the hour go?

The reviewer is now looking at 16 and 18 May. Those shifts add up to 14 hours, exactly as planned. The chart still shows nine hours on 17 May. Rina’s record is intact, and the reviewer still needs to ask her about that day before approval.

[Square’s timecard report](https://squareup.com/help/us/en/article/6140-employee-timecard-reporting) gives managers the hours worked and breaks taken. [Deputy’s review process](https://help.deputy.com/hc/en-au/articles/6997348381327-Approving-your-team-s-timesheets) gives approval its own action. Our simulation stops at review. Nothing here changes pay or contacts Rina.

## What the comparison owes Rina

**Comparison and self-worth** matters most. An extra hour tells us how a shift differed from its plan. It tells us nothing about Rina’s performance or why she stayed. **Belonging and voice** puts her in the next conversation. **Possibility and commitment** keeps the reviewer free to change the selection without approving anything.

| Moment | Lead and reason | How the other principles help |
| --- | --- | --- |
| Find the day | Manuscript keeps the planned and logged hours together in DataTable. BarChart keeps the three dates in order. | Threshold lets the reviewer sort the table. Exchange exposes the direction in the header. |
| Choose the scope | Threshold gives each date a checkbox and the whole page a separate choice. | Manuscript keeps dates attached to the values. Exchange shows a partial check and the selected count. |
| Explain the difference | Exchange pairs the Stat with a dated List. The first ListItem identifies the day to check with Rina. | Manuscript gives both totals and groups matching dates together. Threshold leaves the selection open. The result needs no approval button. |

The same question comes up in editing. A producer comparing the [lengths of podcast episodes](../apps/docs/demos/BeeswarmBasic.svelte) needs the minutes and format before deciding whether an interview ran long. The example supplies both. Whether producers use those clues is still a question for a participant session.

## Follow 17 May through four Expressions

Open [the studio](http://127.0.0.1:4290/), choose **Records** and activate **Logged (h)** twice. Select **17 May**. In every Expression the day comes first in the table and second in the chart. Its nine hours against eight planned account for the entire difference.

| Expression | What the working example shows | Judgment |
| --- | --- | --- |
| Continuity | The grid stays in place as the prompt gives way to the total. | Keep the quiet grid for repeated comparisons. |
| Composition | A frame groups the dates under one result. | Give the list one outline so the two matching shifts read together. |
| Dialogue | The leading accent and date draw attention to the request. | Name Rina in the follow-up so the reader knows whom to ask. |
| Narration | A reading face and closing rule carry the explanation below the numbers. | Keep the numeric columns aligned so a reader can check the sentence against the shifts. |

All four [treatments](../packages/core/src/styles/data-expressions.css) put their optional motion on the frame. The bars used to grow on entry even with the chart cue off. Now the bars, total and follow-up appear at their final values immediately. A Dialogue chart inside a Composition section can turn its cue off independently. System reduced motion takes precedence.

## What changed during review

- **Before selection**, a dash left the reader guessing. A prompt now explains what choosing dates does. Clearing the last date brings the prompt back. A genuine zero always has a count and both totals.
- **During sorting**, faint arrows took different widths. Reserving one space for the arrow keeps the columns still. The Day control measured only 31 px across on touch. Sort buttons and checkboxes now use the shared minimum target size.
- **After selection**, matching shifts used to repeat the same message around the exception. One status now gives the count, difference and totals, then the date to check and a single line for the matching dates.
- **After an interruption**, choose **Back to example** in the API reference. Focus returns to the first selected row, then falls back to the sorted header or **Logged (h)** if nothing is selected.

## Proof and limits

Run `node design/pilot/records.mjs` for the [Chromium exercise](pilot/records.mjs). All 24 layouts passed axe and fit the page and table at 260, 460 and 1280 px across four Expressions, with English in light mode and Indonesian in dark mode. The chart’s text table kept 16–18 May in order with units in hours. Keyboard checks covered sorting, selection, focus return and clearing. In forced colors the check and partial mark remained distinct from their backgrounds.

All three sort buttons and four checkbox targets measured at least 32 × 32 CSS px with a pointer and 44 × 44 with simulated touch. At 260 px the touch exercise sorted, selected all dates, removed 17 May and cleared the selection in all four Expressions.

The blessing-agent token checks passed on five stylesheets. Its state recording reported zero faults. All seven layout captures flagged the first column as blank. Inspection found a named checkbox for each date and one for all dates. Keep those controls. The checker counted visible text and missed what the column does.

The contrast check sampled 19 pairs in each of 72 combinations of Expression, palette and mood. All 126 distinct pairs passed their thresholds. The smallest margins deserve attention when palettes change.

| Sample | Lowest contrast | Threshold |
| --- | ---: | ---: |
| Dialogue count, Izumi in Golden Hour | 4.55:1 | 4.5:1 |
| Idle sort arrows and chart ticks | 6.74:1 | 4.5:1 |
| Active sort arrow and header focus | 5.28:1 | 3:1 |
| Checkbox focus on a selected row, Izumi in Night | 3.21:1 | 3:1 |
| Bar fill, Michiru in Golden Hour | 3.16:1 | 3:1 |

Hover now outlines a bar at full opacity. Fading a fill that starts at 3.16:1 leaves little room to distinguish it from the background.

Run `node design/pilot/records-ssr.mjs` for the [documentation check](pilot/records-ssr.mjs). All 42 examples inherited each Expression with motion off and kept the same text across 168 server renders. List and ListItem share an example, covering 43 components in [batch 4](migration.md#batch-4--find-the-extra-hour). Only the five in Records received this interactive review. Other chart layouts, spoken feedback, physical touch devices and other browser engines remain open.

**Judgment.** Keep the table sortable, the chart chronological and the next question beside the selected total. Ask a reviewer to explain why the zero appeared and what still needs checking. Their answer will tell us whether the change of scope was clear.

A zero can answer a question once the records arrive. In [the project list](recovery.md), the request times out. What can the team conclude while the list is missing?
