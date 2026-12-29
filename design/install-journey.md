# From installation to the first working Button

The developer who opened [Story Panels](story-panels.md) has seen a chapter go to Maya. Now they want to build something themselves. The old installation example showed a “More” button with no action. Choosing npm could leave the pnpm command on screen. On a narrow phone, the first example required horizontal scrolling.

**Manuscript** leads this guide. The reader should be able to explain what the Button changes and find the line that changes it. The [English](../apps/docs/guide/install.md) and [Indonesian](../apps/docs/id/guide/install.md) guides give the reader the same task.

## What leads each moment

| Moment | Lead and reason | How the other two help |
| --- | --- | --- |
| Choose a command | Threshold lets the developer choose the tool their project already uses. | Manuscript puts the Svelte requirement beside the command. Exchange confirms copying or selects the command for manual copying. |
| Try the Button | Exchange shows immediately whether the chapter is marked as read. | Manuscript keeps the title still. Threshold offers undo and explains that a reload resets the example. |
| Build it | Manuscript connects the visible result to the state variable and click handler. | Threshold gives a choice of Svelte or SvelteKit entry point. Exchange gives the developer the same result to check in their own project. |
| Keep exploring | Threshold lets the developer choose between the Button reference, bundle details and the rest of the guide. | Manuscript keeps longer examples readable on a phone. Exchange identifies the English destination for Indonesian readers and returns focus when the compact menu closes. |

The [six threads](README.md#from-six-threads-to-one-design-language) shape that sequence. **Consumer becoming creator** led us to use the same source for the demo and the copyable example. **Art and love** keeps the chapter intact when its reading status changes. **Archetype and authenticity** gives the visitor a reader’s action. Only the homepage simulates sending work for review. **Belonging and voice** gives each language its own runnable example. **Possibility and commitment** keeps the change reversible. **Comparison and self-worth** shows a change in the work without grading the reader. The same interaction can mark a project update as read without implying approval.

## Appearance stays within reach

The six palette names alone took 296 px of the desktop header. At a 1,366 px viewport, the full row of preferences used 502 px in both languages. The selected design, D, uses 156 px for **Appearance** or **Tampilan**. That frees 346 px. On a phone, the selected swatch and chevron share a 59 px control beside the menu button. The panel keeps all six names visible when open.

**Threshold** leads because readers can start installing immediately and change the presentation when they choose. **Manuscript** groups the choices under Palette, Mood and Expression, then gives Calm motion its own switch. **Exchange** updates the page as each choice is made. The panel stays open for comparison. Escape and Close return focus to the trigger. Clicking or tabbing outside resumes reading.

**Exchange** leads during loading because the first tap needs an immediate response. **Manuscript** keeps “Loading appearance…” or “Memuat tampilan…” inside the panel so the guide stays in place. **Threshold** lets readers cancel with Escape, a second tap, an outside click or a change of focus. Svelte attaches to the existing button so a press can begin before the controls load and finish afterward.

The [header](../apps/docs/.vitepress/islands/NavControls.svelte) uses the same theme state as the examples on the Palettes and Dark mode pages. System follows changes to the device setting. A fresh visit starts with Megumi, Daylight and Continuity. The [application provider](../apps/docs-kit/src/DocsIsland.svelte) shares the saved Expression across examples and languages. The homepage demo can override it in the URL. Choose **Use site setting** or **Ikuti pengaturan situs** in the demo to return to inheritance without losing the current story.

## What carries over

The [guide](../apps/docs/.vitepress/islands/InstallExample.svelte) supplies presentation through the existing Expression provider. The Button inherits the application setting unless the section overrides it. Try `?expression=composition`, `?expression=dialogue` or `?expression=narration` alongside the default Continuity. Add `&motion=off` to keep the chosen Expression still. With motion disabled, the status and action label still change together.

The [English](../apps/docs/demos/FirstButton.svelte) and [Indonesian](../apps/docs/demos/FirstButtonId.svelte) examples only need Svelte and the published Button. They leave the illustration, preferences and development Expression API in the guide.

## Checks on the built guides

We compared fresh visits and reloads at `c48949f4` and on the implementation branch. Chromium used Megumi and Daylight in both languages, with emulated touch at the three smaller sizes. We recorded before navigation and captured layout after fonts loaded. The [paired checks](revalidation.md#phase-261--where-does-the-next-step-land) used Blessing UX 0.2.0 in Codex.

The first two columns of results measure how far the code extended past its container, in CSS pixels. The final column gives the bottom edge of the live Button from the top of the viewport. The earlier guide only showed source.

| Viewport | First example before | Widest overflow before | Overflow after, all examples | Button bottom, English / Indonesian |
| --- | ---: | ---: | ---: | ---: |
| 320 × 640 | 215 | 299 | 0 | 601 / 625 |
| 360 × 720 | 175 | 259 | 0 | 601 / 601 |
| 768 × 840 | 0 | 0 | 0 | 542 / 542 |
| 1366 × 840 | 0 | 0 | 0 | 542 / 542 |

The desktop header and divider used to move 32 and 272 px respectively. The docs shell now sets the sidebar class in the initial HTML, removing both jumps. The guides reserve space for the wordmark, links and preferences while the site font loads. Shorter setup instructions kept the first Svelte example from moving down a line at tablet and desktop widths.

During a parallel test run, the recorder attributed two small shifts on the Indonesian guide to hover. Both happened on initial load. An isolated run still showed the reading status moving 3 px at 360 px, but hovering the controls after the fonts loaded left the paragraphs in place at both 360 and 1366 px. All eight isolated state checks passed.

When the sidebar disappears, the guide links move into the mobile navigation. Appearance stays accessible with the navigation closed.

We also opened Appearance at 21 widths from 320 to 1920 px in Chromium and Firefox. The header fits with both mouse and touch input. We kept a 6 px gap beside the wordmark on the smallest phones to make room for Search and the menu.

The layout checks still flag repeated labels and the height of a nested requirements list. Each code sample needs its language and each optional peer needs its own qualifier. The mobile type scale reached nine sizes with the chapter title. The existing desktop sidebar gradient and the shared type scale remain review items.

## Interaction and delivery

- **First activation.** We paused the controls script and tried a click, a tap and Enter in both languages. At `bd72a5f9`, none of the 12 attempts in Chromium and Firefox opened the panel. After the fix all 12 passed, along with six in WebKit. On a fresh visit to either guide, the sum of individually gzipped HTML, JS and CSS grew by 1,087 bytes across the same 41 requests.
- **Keyboard and touch.** The [browser checks](../e2e/install.mjs) exercised selection, copying, manual fallback, reading, undo, focus return and the link to Button in Chromium and Firefox. Chromium checked visible header and guide controls at 15 widths from 320 to 1920 px with 32 px pointer and 44 px touch targets. Forced colors kept selection double-underlined and keyboard focus outlined. Whole-page axe checks found no violations in the initial and read states at 320 and 1366 px or with Appearance or the phone menu open in either language.
- **Motion.** Continuity follows the edge, Composition frames the action, Dialogue answers across the control and Narration follows the line. Turning Expression motion off or requesting reduced motion removed the cue. The reading status remained available as text.
- **Color.** The original solid Button lost contrast during a pointer press in dark mode across all six palettes. We chose the published outline variant so the guide and copied source agree. The underlying solid Button remains a separate library issue. The header now switches its background and text together because the old half-second fade briefly left light text on a light surface. All 1,188 Appearance text and focus samples passed. All 9,360 sampled Button text, edge and focus contrasts passed across both languages, four Expressions, six palettes and three moods. The lowest measured text contrast was 4.515:1 on the pressed Megumi Daylight Button.
- **Package.** Chromium copied the four commands and both Svelte examples from the built guides. Both examples passed Svelte checks and ran in a separate Vite build with npm `blessing-ui@0.16.0`. The packed workspace consumer stayed within all four budgets. Button measured 1,672 bytes of gzipped JS and 4,460 bytes of CSS. The full catalog measured 404,894 bytes of JS and 89,932 bytes of CSS.
- **Page size.** With the illustrated example and expanded navigation, the page grew from 680 to 1,085 elements. The sum of individually gzipped HTML, JS and CSS requested on a fresh visit rose from 206.1 to 216.2 kB in English and from 206.2 to 216.4 kB in Indonesian. The performance tool estimated more than four sequential requests in both builds. These local samples give no reliable LCP or INP comparison.

## What still needs a reader

Ask a developer to choose their package manager, run the copied example and explain what happens on reload. The automated checks used emulated touch. Participant sessions, screen reader use and physical device testing remain open. Keep private session records outside the repository.
