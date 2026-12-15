---
title: Install
description: Add the Svelte package and render one component.
---

Add the Svelte package. Then render one component.

## Package

```sh
pnpm add blessing-ui
```

The package needs Svelte 5.25 or later.

If you use Vue, install `blessing-ui@^0.14`. From 0.15, the package is Svelte only.

## First component

```svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
```

Each component is a named export. The bundler loads that stylesheet and the tokens once.

A button is about 1.5 KB of JS and 1 KB of CSS after gzip. The tokens add about 2 KB once. The [bundle size](/guide/sizes/) page lists every component.

You can load every stylesheet in one step.

```ts
import "blessing-ui/style.css";
```

## Peers

`marked` is an optional peer. Only BlessMarkdown uses it. `@tiptap/core` is an optional peer. Only BlessEditor uses it. `@unovis/svelte` is an optional peer. Only BlessChart uses it. Install a peer only when you use that component.

## Browser

The library needs evergreen browsers. It uses the Popover API, dialog, color-mix(), and CSS nesting. It does not ship polyfills.

## Router link

A link renders an `a` element. SvelteKit handles those links. Call `provideLink` when you want a custom link component.

```svelte
<script lang="ts">
  import { provideLink } from "blessing-ui";
  import CustomLink from "./CustomLink.svelte";

  provideLink(CustomLink);
</script>
```

An href that starts with / or is a bare relative path goes to that component as `to`. Any other href stays a native `a` element.

## Tokens only

If you want tokens and no components, import the token sheet.

```css
@import "blessing-ui/tokens.css";
```

## Next

[Dark mode](/guide/dark-mode/) follows the system. [Palettes](/guide/palettes/) sets the accent. The [design language](/design/) explains the look.
