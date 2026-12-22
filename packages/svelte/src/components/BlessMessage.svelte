<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMessageProps extends BlessExpressionOptions {
    /** sender name, shown in header and used for avatar initials */
    name?: string;
    /** timestamp / meta text in header */
    time?: string;
    /** machine-readable form of `time` for the <time> element */
    datetime?: string;
    avatar?: string;
    /** start = other party, end = self */
    align?: "start" | "end";
    /** hide avatar column (consecutive messages in a group) */
    compact?: boolean;
    class?: string;
    avatarSlot?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessMessage.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    name,
    time,
    datetime,
    avatar,
    align = "start",
    compact = false,
    class: className = "",
    avatarSlot,
    header,
    footer,
    actions,
    children,
    ...rest
  }: BlessMessageProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));
</script>

<article
  class={[
    "bless-message",
    `bless-message--${align}`,
    compact ? "bless-message--compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if !compact}
    <span class="bless-message__avatar">
      {#if avatarSlot}
        {@render avatarSlot()}
      {:else}
        <BlessAvatar src={avatar} {name} size="sm" />
      {/if}
    </span>
  {/if}
  <div class="bless-message__body">
    {#if !compact && (name || time || header)}
      <header class="bless-message__header">
        {#if header}
          {@render header()}
        {:else}
          {#if name}
            <strong>{name}</strong>
          {/if}
          {#if time}
            <time {datetime}>{time}</time>
          {/if}
        {/if}
      </header>
    {/if}
    {#if compact && name}
      <span class="bless-message__sr bless-sr">{name}</span>
    {/if}
    <div class="bless-message__content">{@render children?.()}</div>
    {#if footer}
      <footer class="bless-message__footer">{@render footer()}</footer>
    {/if}
  </div>
  {#if actions}
    <span class="bless-message__actions">{@render actions()}</span>
  {/if}
</article>
