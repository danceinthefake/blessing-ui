<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMenubarProps extends BlessExpressionOptions {
    label?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { setContext } from "svelte";
  import { menubarKey, type MenubarContext } from "./menu";
  import "@blessing-ui/core/styles/components/BlessMenubar.css";

  let {
    expression,
    expressionMotion,
    label,
    class: className = "",
    children,
    ...rest
  }: BlessMenubarProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  let root = $state<HTMLElement | undefined>();
  const menus: { id: string; open: () => void; close: () => void }[] = [];
  const active = $state<{ value: string | null }>({ value: null });

  const triggers = () =>
    Array.from(root?.querySelectorAll<HTMLElement>('[aria-haspopup="menu"][aria-controls]') ?? []);

  function rove(current?: HTMLElement) {
    const all = triggers();
    const keep = current && all.includes(current) ? current : all[0];
    for (const t of all) t.tabIndex = t === keep ? 0 : -1;
  }

  function onFocusin(e: FocusEvent) {
    rove(e.target as HTMLElement);
  }

  setContext<MenubarContext>(menubarKey, {
    register: (id, open, close) => {
      menus.push({ id, open, close });
    },
    unregister: (id) => {
      const i = menus.findIndex((m) => m.id === id);
      if (i >= 0) menus.splice(i, 1);
    },
    active,
    focusNext: (id, dir) => {
      const i = menus.findIndex((m) => m.id === id);
      const next = menus[(i + dir + menus.length) % menus.length];
      if (!next) return;
      const wasOpen = active.value === id;
      menus[i]?.close();
      const trigger = root?.querySelector<HTMLElement>(`[aria-controls="${next.id}"]`);
      trigger?.focus();
      if (wasOpen) next.open();
    },
  });

  $effect(() => {
    if (root) rove();
  });
</script>

<nav
  bind:this={root}
  class={["bless-menubar", className].filter(Boolean).join(" ")}
  aria-label={label}
  onfocusin={onFocusin}
  {...rest}
  {...appearance}
>
  {@render children?.()}
</nav>
