# Experiment 9.11 · One more hour

Maya’s reader opens the ending to find out why the train waited. Bayu looks down a column of hours to find the shift that changed. Both need to keep their place when the available space shrinks.

## Try it

Run `node design/home/serve.mjs` and open [the layout comparison](http://127.0.0.1:4291/#surfaces). Read the ending, then change the panel limit from 560 to 260 px. Watch where Friday’s explanation goes. Try each table setting at the same width. Compare 4, 16 and 32 px corners with no shadow, a soft shadow and a deep shadow.

## Judgment

Try **16 px corners and no shadow** for both panels. At 4 px the reading card feels like a table cell. At 32 px the curve extends past the 20 px padding, crowding the first line. A deep shadow gives both panels the prominence of a floating control. The border and surface color already separate these stationary panels. This is a visual preference for review. The measurements below address layout only.

Manuscript leads in the chapter. Keep the prose in one column and preserve the open ending. In the timesheet, Threshold leads because Bayu needs to compare the old hours with the new ones before deciding. Exchange keeps Rina’s explanation attached to Friday even when it moves below the total.

Measurements updated in [9.13](expressions.md) after restoring Inter.

| Panel limit | Table space | Friday row with inline reason | Friday row with note below | Horizontal travel in scroll mode |
| --- | ---: | ---: | ---: | ---: |
| 260 px | 218 px | 143 px | 38 px | 222 px |
| 360 px | 318 px | 59 px | 38 px | 122 px |
| 560 px | 509 px | 38 px | 38 px | 0 px |

At the narrowest setting the separate note saves 26 px overall and keeps all three shifts equally tall. At the widest setting the inline reason saves 58 px and stays on Friday’s row. **Automatic** moves the note below when the table has less than 300 px available. This provisional cutoff fits the English sample with one changed shift. Test longer translations and several corrections before sharing it across components.

## Evidence

Run `node design/home/check-surfaces.mjs`. Chromium checks 320 and 1280 px windows, three panel limits, four overflow options, three radii and three shadow settings. It checks that the ending stays open, the page and articles fit, and arrow keys move overflowing tables. The table above uses the 1280 px window. The panel limit is a maximum. The two-column layout leaves 509 px inside the widest table.

The narrowest panel also gets an axe scan for each overflow option in all three moods with Megumi. These checks cannot tell us how quickly readers find Friday’s change.
