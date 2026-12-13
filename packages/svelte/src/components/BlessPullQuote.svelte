<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessPullQuoteProps {
    /** the quote, without quote marks */
    text?: string;
    /** who said it */
    speaker?: string;
    /** a role or a source under the name */
    role?: string;
    /** a link to the source, for the cite attribute */
    cite?: string;
    align?: "start" | "center";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessPullQuote.css";

  let {
    text,
    speaker,
    role,
    cite,
    align = "start",
    class: className = "",
    children,
    ...rest
  }: BlessPullQuoteProps = $props();
</script>

<figure
  class={["bless-pullquote", `is-${align}`, className].filter(Boolean).join(" ")}
  {...rest}
>
  <blockquote class="bless-pullquote__quote" {cite}>
    <p>
      {#if children}
        {@render children()}
      {:else}
        {text}
      {/if}
    </p>
  </blockquote>
  {#if speaker}
    <figcaption class="bless-pullquote__by">
      <span class="bless-pullquote__speaker">{speaker}</span>
      {#if role}
        <span class="bless-pullquote__role">{role}</span>
      {/if}
    </figcaption>
  {/if}
</figure>
