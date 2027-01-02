---
title: Stage
---

# Stage

<p class="bless-lead">Page shell: fixed sidebar (22% / 200px inner) + content column (max 1300px) + footer. Collapses to an off-canvas drawer under 800px with focus trap and Esc.</p>

The page frame of an official site: a fixed sidebar beside the content on wide screens, a drawer behind a menu button on phones, and an optional background and footer. Use it once, at the root of a page.

`BlessStage` fills the viewport. Narrow the example until the menu button appears, then try opening and closing the drawer with the keyboard.

[Open Stage on a page of its own ↗](/stage-example){target="_blank"}

<<< ../demos/StageFull.svelte

- On phones the sidebar becomes a drawer. The menu button says whether it is open. Opening moves focus into the drawer and makes the page inert. Esc, the scrim, or `open = false` closes it and returns focus to the button. When closed, it is inert.
- `sidebar`, the children snippet (inside `<main>`), `footer` and `background`. `labels.menu` names the button.

## Usage

```ts
import { BlessStage, BlessSidebarNav } from "blessing-ui";
```

## API

<PropsTable name="BlessStage" />
