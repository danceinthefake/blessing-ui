# Blocks: the contract

A block is a page-sized composition of Blessing components that you **copy into your app**. You do not import it from the package. Each block is one folder. The folder has layers, so you can change the view, the behavior, and the data source one at a time:

```
apps/docs/src/blocks/<slug>/
  index.svelte          presentation: binds the use-case to Bless components; no fetch, no rules
  parts/                presentation: sub-components that only this block uses (optional)
  use<Name>.svelte.ts   application: state and actions; talks to the port, never to fetch (optional)
  domain.ts             domain: types and pure functions, no Svelte imports (optional)
  api.ts                infrastructure: the port interface and a mock adapter that works offline (optional)
  meta.ts               docs only: title, group, order, summary, components used; not part of the copy
```

Dependencies point one way: `index.svelte → use*.svelte.ts → domain.ts`, and `api.ts` implements the port. Nothing imports the view.

Rules:

- Use public components and `--bless-*` tokens only. A block can add layout CSS, but it never changes the style of a component.
- A block must render in every palette and in dark mode. A block is also a test of the system.
- A block ships with a mock adapter, so it works when you copy it. To go live, replace `api.ts`.
- A _composition_ block (`site/`) is the one exception to the rule against imports between blocks. It assembles sibling blocks, so its page tells you to copy those folders too.
- A small block has only `index.svelte` and `meta.ts`. Do not make empty layers "for later".
- `npx blessing-ui add <slug>` copies the folder into `src/features/<slug>/`, or into `src/lib/features/<slug>/` in SvelteKit. Then render `index.svelte` from a page.

`pnpm docs:blocks` makes the block list (`src/generated/blocks.json`) and the block pages from the `meta.ts` of each folder.
