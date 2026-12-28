# Experiment 9.6 · What remains at rest?

Maya still needs a reply. Take away the train, the accent color and the movement. Can the writer still see which draft changed and what retrying will do? On Bayu’s screen, can he still find the extra hour and his unfinished note?

## Judgment

Keep **Continuity** as the default. It gives the current status a steady position without asking the reader to learn a new layout. Keep the other three Expressions available. Each offers a different way to read the same task.

| Expression | What stays visible | Main tradeoff |
| --- | --- | --- |
| Continuity | A vertical mark locates the status beside the task. | The difference is subtle until a result changes. |
| Composition | Two outlined frames separate the evidence and decision. | Borders and padding leave less space for long labels. |
| Dialogue | A response panel and an inset message distinguish the request from the reply. | The extra framing takes space on narrow screens. |
| Narration | One reading column leads from the passage or table to the consequence. | The action sits farther down the page. |

Manuscript leads when comparing the original and revised values. Threshold keeps the choice near its consequence. Exchange leads after a reply fails. Those priorities apply to all four Expressions.

## Compare the same interruption

Start the preview with `node design/home/serve.mjs`.

1. In [Chapter](http://127.0.0.1:4291/#chapter), choose **Apply and reply** with the default failed reply. Leave the retry pending.
2. Turn on **Structure only**. Cycle through the four Expressions. Check which revision Maya has and whether retrying would save another edit. Open **Inspect Diff** if you need context.
3. In [Timesheet](http://127.0.0.1:4291/#timesheet), start a note. Repeat the comparison at 260 and 460 px. Check the note before deciding.
4. Turn **Structure only** off. The previous animation preference returns.

The layouts apply to the full preview as well. The switch hides artwork, removes hue and suppresses motion within the example. The surrounding site navigation and separate API reference retain their normal presentation. This is a local review control.

## Evidence

Run `node design/home/check-structure.mjs`. Chromium tested both blocks at two widths in four Expressions with system motion allowed. All 16 cases passed. The tests check the layout markers, hidden artwork, grayscale, inactive motion, retained task state, action descriptions on the chapter and restoration of both animation preferences.

The language regression now measures the outside of each panel. A 260 px Composition panel with two 2 px borders has a 256 px inner width before padding. Overflow is checked separately. The language, chapter and timesheet suites passed.

These checks establish geometry and behavior. Reader recognition remains untested. In a reader trial, hide the explanatory hint and ask what the next action will change.
