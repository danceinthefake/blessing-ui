<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessBlockUIProps extends BlessExpressionOptions {
    blocked?: boolean;
    fullscreen?: boolean;
    label?: string;
    class?: string;
    children?: Snippet;
    indicator?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/components/BlessBlockUI.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    blocked = false,
    fullscreen = false,
    label = "Busy",
    class: className = "",
    children,
    indicator,
    ...rest
  }: BlessBlockUIProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let overlay = $state<HTMLElement | undefined>();
  let content = $state<HTMLElement | undefined>();
  let previous: HTMLElement | null = null;
  let wasBlocked = false;

  // Content goes inert; a focused control inside would silently lose focus to <body>, so park it
  // on the overlay before inert applies and hand it back after unblocking.
  $effect.pre(() => {
    const on = blocked;
    if (on === wasBlocked) return;
    wasBlocked = on;
    if (typeof document === "undefined") return;
    if (on) {
      const active = document.activeElement as HTMLElement | null;
      if (!active || !content?.contains(active)) return;
      previous = active;
      tick().then(() => overlay?.focus());
    } else if (previous?.isConnected) {
      const target = previous;
      previous = null;
      tick().then(() => {
        if (target.isConnected) target.focus();
      });
    }
  });
</script>

<div
  class={[
    "bless-block",
    blocked ? "bless-block--on" : "",
    fullscreen ? "bless-block--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div bind:this={content} class="bless-block__content" inert={blocked || undefined}>
    {@render children?.()}
  </div>
  <!-- always present, so the change is announced; a region inserted with its text often is not -->
  <span class="bless-block__sr bless-sr" role="status">{blocked ? label : ""}</span>
  {#if blocked}
    <div bind:this={overlay} class="bless-block__overlay" aria-label={label} tabindex="-1">
      {#if indicator}
        {@render indicator()}
      {:else}
        <BlessSpinner size="lg" label="" />
      {/if}
    </div>
  {/if}
</div>
