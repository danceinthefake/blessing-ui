# Experiment 9.15 · Will Friday’s handover still be there tomorrow?

A developer found Rina’s name in the shift handover, expanded the note and chose Narration. They copied the code, opened the project page and stopped for the day. When they reloaded, the page offered **The last train**. One click would have downloaded the wrong project.

[Experiment 8.5](journey.md) had passed because the developer finished in one sitting. The URL ended in `#project` for every example. Only the open tab knew which one to build.

## Judgment

**Keep the active example in the link.** A bookmark should reopen the work the developer recognized. A fresh visit still begins with the chapter, Megumi, Daylight and Continuity. An example link never marks a passage as read or starts a download.

Manuscript leads because the passage has to stay recognizable from the guide to the installed app. Threshold separates reading the example, copying a link and downloading a project. Exchange tells the developer whether the copy worked and gives them a selectable link if the browser refused it.

**Told like a Story** means that after an interruption the next step still follows from the last one. **For Everyone** gives a writer and a shift team the same way to resume, even when one wants to keep reading inline and the other needs a separate reader.

## Try both endings

Run `pnpm --filter blessing-ui build` and `node design/home/serve.mjs` from the repository root. Start at [Story panels](http://127.0.0.1:4291/#b), choose **Get started**, then **Try the Excerpt guide**. Or reopen one of these project pages.

| Example | What should return | What to try |
| --- | --- | --- |
| [Friday handover](http://127.0.0.1:4291/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project) | Night, Izumi, Narration, expanded, animation off, 7rem | Choose **Edit in playground**, collapse the note and open the reader. Find who calls the courier. |
| [The last train](http://127.0.0.1:4291/?reading=composition&mood=golden&reader=false#project) | Golden Hour, Megumi, Composition, collapsed, animation on, 9rem | Return to the guide through the playground. Expand the chapter inline to find out why the train waited. |

Choose **Build this app**, then **Copy example link**. Open the link in a fresh tab on the same computer while the preview runs. Check the title and settings before downloading. The link points to the local development server. To take the project elsewhere, keep the downloaded archive.

## What travels

The guide, playground and project preserve the active passage, expansion, Expression, animation, mood, palette, height and reader choice. Changes update the current history entry. Back and Forward move between pages without stepping through every swatch. Reset keeps the passage and its expansion. The other passage’s expansion lives only in the tab.

The guide now respects inline reading and disabled animation on return. Its short snippet uses the 0.16.0 API. The playground and starter use the development Expression provider. The example’s Expression stays separate from the application Expression used in the blocks. **Copy example link** includes only the example choices. It drops unrelated parameters, including the application override.

## Proof and limits

| Check | Observed |
| --- | --- |
| [Complete journeys](journey.mjs) | Both examples survived reloads in the guide, playground and project, Back and Forward, reopening a copied link and retrying a failed download. Each archive’s Excerpt.svelte matched the playground clipboard byte for byte. |
| Installed apps | Both projects installed, built and ran. The reading action was reversible. The handover offered a reader and the chapter stayed inline. All 12 axe and overflow checks passed at 320, 820 and 1280 px across the project pages and apps. |
| [Link checks](check-links.mjs) | All 3,456 combinations encoded and decoded correctly. Chromium exercised the manual copy fallback and return to the guide in each Expression at 320 px. Invalid choices returned to defaults. |
| Blessing Agent UX | The first recording caught Izumi changing to Megumi at the same address. Layout checks flagged two decorative layers and a small mobile gap. After simplifying the project panel and separating it from the instructions, both recordings and all four layout checks at 360 and 1280 px passed. |

Run `node design/home/check-links.mjs` and `node design/home/journey.mjs` after the package build. The app checks need Node.js 26, pnpm, tar and access to the dependencies. The 3,456 cases test URL conversion. Two cases go through installation. These are Chromium checks on one component. Whether people recognize the returning example and understand the local link still needs a participant trial.
