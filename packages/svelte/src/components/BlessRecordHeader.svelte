<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessRecordFact {
    label: string;
    value: string;
  }

  export interface BlessRecordHeaderProps extends BlessExpressionOptions {
    title: string;
    code?: string;
    status?: string;
    color?: "text" | "success" | "warning" | "danger";
    facts?: BlessRecordFact[];
    level?: 1 | 2 | 3;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessRecordHeader.css";

  const MARK = { text: "●", success: "✓", warning: "!", danger: "✕" } as const;

  let {
    expression,
    expressionMotion,
    title,
    code,
    status,
    color = "text",
    facts = [],
    level = 1,
    children,
    class: className = "",
    ...rest
  }: BlessRecordHeaderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const tag = $derived(`h${level}`);
</script>

<header
  class={["bless-record", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-record__top">
    <div class="bless-record__name">
      {#if code}<span class="bless-record__code">{code}</span>{/if}
      <svelte:element this={tag} class="bless-record__title">{title}</svelte:element>
      {#if status}
        <span class={["bless-record__status", `is-${color}`].join(" ")}>
          <span aria-hidden="true">{MARK[color]}</span>
          {status}
        </span>
      {/if}
    </div>
    {#if children}<div class="bless-record__actions">{@render children()}</div>{/if}
  </div>
  {#if facts.length}
    <dl class="bless-record__facts">
      {#each facts as f (f.label)}
        <div class="bless-record__fact">
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      {/each}
    </dl>
  {/if}
</header>
