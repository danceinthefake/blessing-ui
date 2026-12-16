# blessing-ui

Blessing UI is a Svelte 5 component library with 443 components, three moods, and six palettes. The docs, with a live demo for each component, are at [ui.blessing.id](https://ui.blessing.id).

## Install

```sh
pnpm add blessing-ui
```

The package needs Svelte 5.25 or later.

## First component

```svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
```

Each component is a named export. The bundler loads the stylesheet of that component and the tokens once. To load every stylesheet in one step, import `blessing-ui/style.css`.

## Optional peers

Install a peer only when you use the component that needs it.

- `marked` for BlessMarkdown.
- `@tiptap/core` for BlessEditor.
- `@unovis/svelte` for BlessChart.

## Blocks

Blocks are finished sections that you copy into your app as source. This command copies one block:

```sh
npx blessing-ui add <slug>
```

The [blocks page](https://ui.blessing.id/blocks/) lists each block.

## Links

- [Install guide](https://ui.blessing.id/guide/install/)
- [Changelog](https://github.com/danceinthefake/blessing-ui/blob/main/CHANGELOG.md)
- [Credits](https://ui.blessing.id/design/credits/)

The Vue 3 version stays as `@blessing-ui/vue` 0.14. It does not get new features.

## License

MIT
