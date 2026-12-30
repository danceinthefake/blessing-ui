---
title: Blocks
---

# Blocks

Try a complete screen with sample data. Choose a block to run it, inspect the files or copy the source into your project.

<BlockCatalog />

## Make a block your own

[Install Blessing UI](/guide/install) first. Each screen has its own command to copy the source. For example, to let a teammate submit a week for approval, start with [Timesheet](/blocks/timesheet).

```sh
npx blessing-ui add timesheet
```

Open `src/features/timesheet/` or `src/lib/features/timesheet/` in SvelteKit. Render `index.svelte` on a page. Follow the state through `useTimesheet.svelte.ts` and the calculations in `domain.ts`. Connect `api.ts` to your own data when you are ready.

Small blocks keep their data in the view. Larger ones may split the view into `parts/`. [Full site](/blocks/site) brings six sections together. Its command copies the sibling folders too.

See [site types](/design/site-types) for other ways to combine components.
