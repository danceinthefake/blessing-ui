<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAlertLabels {
    close: string;
  }

  export interface BlessAlertProps extends BlessExpressionOptions {
    title?: string | Snippet;
    color?: "text" | "accent" | "danger" | "warning" | "success" | "info";
    /** assertive (role=alert) vs polite (role=status) */
    live?: "alert" | "status" | "none";
    dismissible?: boolean;
    open?: boolean;
    labels?: Partial<BlessAlertLabels>;
    class?: string;
    ondismiss?: () => void;
    icon?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessAlert.css";

  let {
    expression,
    expressionMotion,
    title,
    color = "text",
    live = "status",
    dismissible = false,
    open = $bindable(true),
    labels,
    class: className = "",
    ondismiss,
    icon,
    children,
    ...rest
  }: BlessAlertProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  let root = $state<HTMLElement>();

  export function focus() {
    root?.focus();
  }

  const pack = useLabelPack("BlessAlert");
  const text = $derived<BlessAlertLabels>({
    close: "Dismiss",
    ...(pack() as Partial<BlessAlertLabels>),
    ...labels,
  });

  function dismiss() {
    open = false;
    ondismiss?.();
  }
</script>

{#if open}
  <div
    bind:this={root}
    class={["bless-alert", `bless-alert--${color}`, className].filter(Boolean).join(" ")}
    role={live === "none" ? undefined : live}
    {...rest}
    {...appearance}
  >
    {#if icon}
      <span class="bless-alert__icon">{@render icon()}</span>
    {/if}
    <div class="bless-alert__body">
      {#if title}
        <strong class="bless-alert__title">
          {#if typeof title === "string"}
            {title}
          {:else}
            {@render title()}
          {/if}
        </strong>
      {/if}
      <div class="bless-alert__text">{@render children?.()}</div>
    </div>
    {#if dismissible}
      <button type="button" class="bless-alert__close" aria-label={text.close} onclick={dismiss}>
        <BlessIcon name="close" size="sm" />
      </button>
    {/if}
  </div>
{/if}
