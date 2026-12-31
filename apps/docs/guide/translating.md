---
title: Translating the library
---

# Translating the library

Translate Copy and its confirmation together. Pass a label pack to `provideLabels` once and the components below it will use those words, including announcements for screen readers.

```ts
import { provideLabels } from "blessing-ui";

// in the script of your root component
provideLabels({
  BlessCopyButton: { copy: "Copiar", copied: "Copiado" },
  BlessPoll: { vote: "Votar", votes: (n) => `${n} votos` },
});
```

To cover the whole app, call it in the root layout, for example `src/routes/+layout.svelte` in SvelteKit.

<Demo title="Switch the language">
  <LabelsSwitch />
  <template #code>

<<< ../demos/LabelsSwitch.svelte

  </template>
</Demo>

## Bahasa Indonesia

The library ships one complete pack: `labelsId`, in Indonesian. It translates built-in messages for components that read a label pack.

```ts
import { labelsId, provideLabels } from "blessing-ui";

provideLabels(labelsId);
```

To change a few words, spread it and replace them: `{ ...labelsId, BlessPoll: { ...labelsId.BlessPoll, vote: "Coblos" } }`.

To write your own complete pack for another language, give it the type `BlessLabelsFull`. Then the typecheck tells you each word that is missing, also when a new version of the library adds one.

## How it works

A pack maps each component name to its built-in messages. See `BlessLabelsFull` for the keys and the component’s API table for local overrides. A message with numbers or names is a function of them, so plurals can follow the rules of your language.

For each word, the component picks the first source that has it:

1. An explicit prop on the component, such as `labels` or `ruleState`.
2. The pack.
3. The English default.

You can mix them. Use the pack for the whole app and a `labels` prop for one place that needs different words.

## Change the language at run time

Pass a getter, and the words change when the state that it reads changes. The demo above passes `() => packs[lang]`, and `lang` is `$state`. Your i18n library can build the pack from its message files. The library does not load languages itself. Apart from `labelsId`, it ships no translations.

## Preview and version 0.17.0 {#preview}

Append `!` to the sample in the [Indonesian PasswordInput](/id/components/password-input). The meter changes from “Cukup” to “Kuat”. The nested meter in npm 0.17.0 still uses English. On a standalone [PasswordMeter](../components/password-meter), set `labels`, `rules` and `ruleState` directly.

The preview extends the pack to cover the meter, omitted counts in [JsonViewer](../components/json-viewer) and the summary and fold button in [Diff](../components/diff). The examples run on 0.17.0, where some of this feedback remains in English.

## What a pack does not cover

Supply these values separately.

- Props that name a single thing, such as `label`, `placeholder`, and `emptyText`. You pass them on each component.
- Dates, numbers, and time zones. They use `Intl` with the `locale` prop, or the language of the browser.

Direction is separate too. Set `dir` and `lang` on `<html>`, as the [right-to-left guide](/guide/rtl) shows.

<script setup>
import LabelsSwitch from "../demos/LabelsSwitch.svelte?island";
</script>
