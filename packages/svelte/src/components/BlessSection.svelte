<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSectionProps extends BlessExpressionOptions {
    title?: string;
    /** watermark text; defaults to title. Pass "" to hide */
    watermark?: string;
    watermarkPosition?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
    headingLevel?: 1 | 2 | 3 | 4;
    /**
     * `label` (default): small bold uppercase title + pale skewed watermark — the TV site.
     * `hanging`: one big tracked title hung off the bottom edge of the `band` snippet, with
     * `subtitle` under it — the film site. No watermark.
     */
    headline?: "label" | "hanging";
    /** small tracked line under a hanging headline (e.g. the Japanese reading) */
    subtitle?: string;
    class?: string;
    band?: Snippet;
    /** a snippet for the title, in place of the `title` text */
    titleSlot?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import BlessWatermark from "./BlessWatermark.svelte";
  import "@blessing-ui/core/styles/components/BlessSection.css";

  let {
    expression,
    expressionMotion,
    title,
    watermark,
    watermarkPosition,
    headingLevel = 2,
    headline = "label",
    subtitle,
    class: className = "",
    band,
    titleSlot,
    children,
    ...rest
  }: BlessSectionProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const wm = $derived(watermark ?? title);
  const showWatermark = $derived(headline === "label" && wm !== undefined && wm !== "");
  const headingTag = $derived(`h${headingLevel}`);
</script>

<section
  class={["bless-section", `bless-section--${headline}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if band}
    <div class="bless-section__band">{@render band()}</div>
  {/if}
  {#if showWatermark}
    <BlessWatermark text={wm!} position={watermarkPosition} />
  {/if}
  <div class="bless-section__body">
    {#if title || titleSlot}
      <svelte:element this={headingTag} class="bless-section__title">
        <span class="bless-section__title-text">
          {#if titleSlot}
            {@render titleSlot()}
          {:else}
            {title}
          {/if}
        </span>
        {#if headline === "hanging" && subtitle}
          <span class="bless-section__subtitle">{subtitle}</span>
        {/if}
      </svelte:element>
    {/if}
    {@render children?.()}
  </div>
</section>
