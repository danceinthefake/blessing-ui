<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSkeletonProps extends BlessExpressionOptions {
    width?: string;
    height?: string;
    /** render n text lines instead of one block */
    lines?: number;
    /** an avatar placeholder: square like BlessAvatar, never leaning */
    avatar?: boolean;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSkeleton.css";

  let {
    expression,
    expressionMotion,
    width = "100%",
    height = "1em",
    lines,
    avatar = false,
    class: className = "",
    ...rest
  }: BlessSkeletonProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));
</script>

{#if lines}
  <div
    class={["bless-skeleton-lines", className].filter(Boolean).join(" ")}
    aria-hidden="true"
    {...rest}
    {...expressionFrame()}
  >
    {#each Array.from({ length: lines }, (_, i) => i + 1) as i (i)}
      <span
        class="bless-skeleton"
        style:width={i === lines && lines > 1 ? "60%" : width}
        style:height
      ></span>
    {/each}
  </div>
{:else}
  <span
    class={["bless-skeleton", avatar ? "bless-skeleton--avatar" : "", className]
      .filter(Boolean)
      .join(" ")}
    style:width
    style:height
    aria-hidden="true"
    {...rest}
    {...expressionFrame()}
  ></span>
{/if}
