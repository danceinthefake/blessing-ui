# Following a task in Bahasa Indonesia

A reader can find the right task in Indonesian, then meet English controls and reference notes. Follow the same task through the preview, its outcome and the source a developer takes away.

## Decisions and checks

- M23. Exchange leads in a working block because the reader needs to act and recognise the result. Threshold keeps the language across the frame and full page. Manuscript distinguishes the published template from the translated preview. Check the Timesheet handoff to Bayu and compare every copyable file with the release.
- M24. Exchange leads when trying a component. Threshold keeps the first label familiar. Manuscript shows the same example in the code panel. Check the two approval decisions and verify that the examples compile against the published API.
- M25. Manuscript leads in the reference because a developer needs the exact contract. Threshold keeps the headings predictable. Exchange connects instructions with the words on the controls. Preserve identifiers, types and defaults and check every description.
- M26. Threshold leads across routes because readers need to keep their place. Manuscript keeps both indexes accurate. Exchange preserves search and keyboard actions. Compare English and Indonesian routes, phone and desktop layouts, accessibility, motion and delivery cost against the merged site.

Use the existing Expression provider and theme settings throughout. Browser evidence describes automated checks. It cannot establish how participants understand the examples.

## Maintaining both editions

Start with the working example. Keep its state keys, proper names and public API stable. Add the reader-facing words to the [block](../apps/docs-kit/id/blocks.json) or [demo](../apps/docs-kit/id/demos.json) catalog under the source file. A key matches a whole string, text node or template fragment. Use a node prefix such as `Text:` when the same word also serves as a code value. Check the initial selection and the result of an action in each language. A correctly translated label can still point to the wrong state.

Run `pnpm docs:build` to generate `apps/docs/id/examples` from the Svelte sources. The server render, interactive demo and copy panel use the same file. Existing hand-written Indonesian demos stay in `apps/docs/demos`. The block source panel always copies the npm template. The [API catalog](../apps/docs-kit/id/api.json) uses exact descriptions from component metadata. A missing description or a stale example key stops the build. New example text still needs editorial review.

Some controls take their defaults outside the published label pack. The [defaults catalog](../apps/docs-kit/id/defaults.json) supplies public props when the example has no explicit value or spread. Keep language codes and selection keys stable even when the reader sees a translated label.

A few strings belong to 0.17.0 itself. For example, the password input’s nested strength meter, the JSON viewer’s omitted item count and the diff summary can still render English. The [M27–M30 preview](component-localization.md) covers these messages. Applications using the published package need a future release to inherit them. The preview also uses the workspace calendar fix that requests a numeric day. In Chromium the full Indonesian date otherwise begins the day with a zero, so the accessible name for day 1 contains “01”.

Run `pnpm --filter docs check:published` after the build. This checks both editions of the demos and the generated block previews against the release. The browser checks in [components](../e2e/components.mjs) and [sections](../e2e/sections.mjs) exercise search, language changes, keyboard decisions, copied examples and the handoff to Bayu.

## Reading the results

In ApprovalFlow, the stage and each reviewer can have different decisions. Keep both statuses visible even when the words coincide. The layout review flagged this repetition in the baseline and final build. At 320 px the page still uses eight font sizes. The approval cards retain their existing borders and accent strips. The desktop state check flagged a small heading movement. Six fresh mobile visits showed layout shift scores of 0 to 0.0004 after the change.

The automated checks covered six widths from 320 to 1,366 px on the Indonesian component pages and four widths on the block previews. The palette check covered 18 palette and mood combinations on the Indonesian index and ApprovalFlow. Check comprehension separately with participants, especially the jump from an Indonesian preview to an English CLI template.

## Measurements against M22

The build produced 1,129 pages, up from 1,080. Search opens guides and omits the standalone examples and frames. All 440 pairs of component guides keep the same API contract across 634 distinct descriptions. All 148 copyable files across 48 blocks matched the published 0.17.0 templates.

A first implementation sent both example lists to every page. Each example now has a direct entry checked against the build manifest. The shared loader went from 22,919 to 2,653 bytes after gzip. The table counts **all requested JavaScript** on fresh 320 px Chromium visits, compressed per response at gzip level 9. The previous Indonesian Timesheet guide embedded the English frame.

| Visit | M22 bytes | M26 bytes |
| --- | ---: | ---: |
| Indonesian installation guide | 71,055 | 50,770 |
| Indonesian ApprovalFlow | 70,564 | 66,712 |
| Timesheet frame | 76,707 | 72,842 |

Indonesian search grew from 337,958 to 341,131 gzipped bytes. ApprovalFlow HTML grew from 8,686 to 8,745. The packed consumer stayed within all four budgets. Button used 1,672 bytes of JavaScript and 4,427 bytes of CSS after gzip. The full consumer used 404,896 and 89,778 bytes respectively.
