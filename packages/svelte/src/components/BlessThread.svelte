<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessThreadComment {
    id: string | number;
    name?: string;
    avatar?: string;
    time?: string;
    datetime?: string;
    body?: string;
    replies?: BlessThreadComment[];
    collapsed?: boolean;
  }

  export interface BlessThreadProps extends BlessExpressionOptions {
    comments: BlessThreadComment[];
    maxDepth?: number;
    depth?: number;
    labels?: Partial<{ replies: (n: number) => string }>;
    class?: string;
    children?: Snippet<[{ comment: BlessThreadComment; depth: number }]>;
    footer?: Snippet<[{ comment: BlessThreadComment; depth: number }]>;
    actions?: Snippet<[{ comment: BlessThreadComment; depth: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessMessage from "./BlessMessage.svelte";
  import BlessThread from "./BlessThread.svelte";
  import "@blessing-ui/core/styles/components/BlessThread.css";

  let {
    expression,
    expressionMotion,
    comments,
    maxDepth = 3,
    depth = 0,
    labels,
    class: className = "",
    children,
    footer,
    actions,
    ...rest
  }: BlessThreadProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessThread");

  function count(c: BlessThreadComment): number {
    return (c.replies ?? []).reduce((n, r) => n + 1 + count(r), 0);
  }

  function words(n: number) {
    const fn =
      labels?.replies ??
      (pack().replies as ((n: number) => string) | undefined) ??
      ((x: number) => (x === 1 ? "1 reply" : `${x} replies`));
    return fn(n);
  }
</script>

<ol
  class={["bless-stagger", "bless-thread", depth > maxDepth ? "bless-thread--flat" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each comments as c (c.id)}
    <li class="bless-thread__item">
      {#snippet itemFooter()}
        {#if footer}
          {@render footer({ comment: c, depth })}
        {/if}
      {/snippet}
      {#snippet itemActions()}
        {#if actions}
          {@render actions({ comment: c, depth })}
        {/if}
      {/snippet}
      <BlessMessage
        name={c.name}
        avatar={c.avatar}
        time={c.time}
        datetime={c.datetime}
        footer={footer ? itemFooter : undefined}
        actions={actions ? itemActions : undefined}
      >
        {#if children}
          {@render children({ comment: c, depth })}
        {:else}
          {c.body}
        {/if}
      </BlessMessage>
      {#if c.replies?.length}
        <details class="bless-thread__replies" open={!c.collapsed}>
          <summary class="bless-thread__toggle">{words(count(c))}</summary>
          <BlessThread
            comments={c.replies}
            {maxDepth}
            {labels}
            depth={depth + 1}
            {children}
            {footer}
            {actions}
          />
        </details>
      {/if}
    </li>
  {/each}
</ol>
