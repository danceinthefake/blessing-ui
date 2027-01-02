---
title: NavigationMenu
---

# NavigationMenu

<p class="bless-lead">Horizontal nav with panels</p>

A site's top navigation, where some entries open a panel of links. It is navigation, not commands: for an app's File / Edit menus use [Menubar](./menubar). On phones, [BottomTabs](./bottom-tabs) or a [Drawer](./drawer).

<Demo title="Basic">
  <NavigationMenuBasic />
  <template #code>

<<< ../demos/NavigationMenuBasic.svelte

  </template>
</Demo>

- Entries with `items` open a panel: on hover with a mouse, on tap on touch screens, and with Enter, Space or ↓ from the keyboard (focus moves into the panel). ← / → move between entries.
- Esc closes the panel and returns focus to its entry. Tabbing out of it closes it too.
- A click on a panel link closes the panel and returns focus to its entry. The entries wrap on a narrow screen. A panel that is too long for the screen scrolls.
- `active` marks the current section (`aria-current="page"`). `panel` replaces the panel's links with your own layout.

## Usage

```ts
import { BlessNavigationMenu } from "blessing-ui";
```

## API

<PropsTable name="BlessNavigationMenu" />

<script setup>
import NavigationMenuBasic from "../demos/NavigationMenuBasic.svelte?island";
</script>
