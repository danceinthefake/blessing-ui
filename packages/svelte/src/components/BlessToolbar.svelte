<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessToolbarProps {
    label?: string;
    surface?: "surface" | "bg" | "none";
    class?: string;
    start?: Snippet;
    center?: Snippet;
    end?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useRovingFocus } from "../runes/useRovingFocus.svelte";
  import "@blessing-ui/core/styles/components/BlessToolbar.css";

  let {
    label = "Toolbar",
    surface = "surface",
    class: className = "",
    start,
    center,
    end,
    children,
    ...rest
  }: BlessToolbarProps = $props();

  let root = $state<HTMLElement | undefined>();

  useRovingFocus(() => root);
</script>

<div
  bind:this={root}
  class={["bless-toolbar", `bless-toolbar--${surface}`, className].filter(Boolean).join(" ")}
  role="toolbar"
  aria-label={label}
  {...rest}
>
  <div class="bless-toolbar__start">{@render start?.()}</div>
  <div class="bless-toolbar__center">{@render center?.()}{@render children?.()}</div>
  <div class="bless-toolbar__end">{@render end?.()}</div>
</div>