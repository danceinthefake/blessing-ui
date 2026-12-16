# Install

::: code-group

```sh [pnpm]
pnpm add blessing-ui
```

```sh [npm]
npm install blessing-ui
```

```sh [yarn]
yarn add blessing-ui
```

```sh [bun]
bun add blessing-ui
```

:::

```svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
```

That is all. Every component is a named ESM export with its own stylesheet attached, so a bundler pulls in only what you import. A button alone is about 1.5 KB of JS and 1 KB of CSS gzipped, plus about 2 KB of tokens once. [Bundle size](./sizes) shows the cost of each component. The package entry imports `tokens.css`, so the `--bless-*` custom properties exist as soon as you import anything from the library. Bundlers honor the `sideEffects` field of the package. All current bundlers do.

If you use Vue, install `blessing-ui@^0.14`. From 0.15, the package is for Svelte 5 only.

To load all styles up front, for example with no bundler or with a CDN, import the full sheet once:

```ts
import "blessing-ui/style.css"; // tokens + every component's styles
```

## One file per component

Each component also has an entry of its own. Import it from `blessing-ui/components/<Name>`. The bundler then reads only that file and its own styles, and the tokens load once.

```svelte
<script lang="ts">
  import BlessButton from "blessing-ui/components/BlessButton";
</script>
```

The runes have entries of their own too, such as `blessing-ui/runes/useTheme`. Import functions, keys, and types, such as `provideLabels` and `provideLink`, from `blessing-ui` as before.

## Tokens only

If you only want the design tokens (no components), follow the same [design language](../design/): ink at rest, the lean on attention, the accent only on what is chosen.

```css
@import "blessing-ui/tokens.css";
.tab {
  color: var(--bless-color-text);
  transform: skewX(var(--bless-skew));
}
.tab:hover,
.tab:focus-visible {
  --bless-skew: var(--bless-lean);
}
.tab[aria-selected="true"] {
  background: var(--bless-color-accent);
  color: var(--bless-color-on-accent);
}
```

## Requirements

- Svelte `^5.25`.
- `marked` `^18` is an **optional** peer. Only `BlessMarkdown` uses it, and you pass its `lexer` to the component, so the library never loads it. If you do not use Markdown, ignore the peer warning.
- `@tiptap/core` `^3` is an **optional** peer. Only `BlessEditor` uses it. If you use the editor, install it. Otherwise, ignore the peer warning.
- `@unovis/svelte` `^1.8` is an **optional** peer. Only `BlessChart` uses it. If you use the chart frame, install it. Otherwise, ignore the peer warning.
- Evergreen browsers. Hard requirements: the Popover API, `<dialog>`, `color-mix()`, CSS nesting. No polyfills are shipped.
- Progressive features degrade quietly where the browser does not support them:
  - `field-sizing`: the Textarea `autogrow` stays fixed-height.
  - `appearance: base-select`: `BlessSelect` styles its dropdown on Chrome 135 and later. Other browsers show the native picker, unstyled.
  - `@property`: the lean snaps instead of animating.
  - `:has()`: a checkbox or switch label does not lean while its input has focus.
- Fonts are not bundled. See [Fonts](./fonts).

## With a router

All components that render a link render a plain `<a>` by default. These components include `BlessSidebarNav`, `BlessButton href`, cards, list items, breadcrumbs, pagination, menus, tabs, and the tree. SvelteKit routes a plain `<a>` by itself, so in SvelteKit you get client-side navigation and preloading with no extra step.

To use a link component of your own, provide it once in a layout. All components below that layout then use it for in-app paths:

```svelte
<!-- +layout.svelte -->
<script lang="ts">
  import { provideLink } from "blessing-ui";
  import AppLink from "$lib/AppLink.svelte";

  let { children } = $props();
  provideLink(AppLink);
</script>

{@render children()}
```

The link component gets the path as `to`, the other attributes as they are, and its content as the `children` snippet.

Rule: an `href` that starts with `/` or is a bare relative path goes to the link component as `to`. Anything else stays a native `<a>`: a scheme (`https:`, `mailto:`), a protocol-relative `//`, a `#hash`, or `external: true`. The library imports nothing from any router.

## Next

[Dark mode](./dark-mode) follows the OS out of the box. [Palettes](./palettes) selects the accent that the whole library wears. The [Design language](../design/) explains why the library looks and behaves this way.
