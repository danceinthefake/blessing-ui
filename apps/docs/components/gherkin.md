---
title: Gherkin
---

# Gherkin

<p class="bless-lead">Gherkin scenario block with copy button and examples table</p>

Displays a Gherkin feature or scenario with structured token styling and hanging step indents. For general code listings with tabs or line highlights, use [CodeBlock](./code-block).

<Demo title="Basic">
  <GherkinBasic />
  <template #code>

<<< ../demos/GherkinBasic.svelte

  </template>
</Demo>

- `code` accepts raw Gherkin text. `tokenizeGherkin` highlights headers, step keywords, `@tags`, `# comments`, and `<placeholder>` tokens.
- Pass `examples` as an array of `{ name?, headers, rows }` objects to render striped `BlessTable` blocks below the scenario.
- `wrap` wraps long step lines by default. Set `wrap={false}` to scroll horizontally instead.
- `copy` shows a copy button in the frame header and announces the result to screen readers. Set `copy={false}` to hide the button.
- Pass `labels` to translate `copy`, `copied`, `copiedLive`, and `examples`.

## Usage

```ts
import { BlessGherkin, tokenizeGherkin } from "blessing-ui";
```

## API

<PropsTable name="BlessGherkin" />

<script setup>
import GherkinBasic from "../demos/GherkinBasic.svelte?island";
</script>
