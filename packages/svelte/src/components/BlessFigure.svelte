<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessFigureLabels {
    credit: (who: string) => string;
  }

  export interface BlessFigureProps extends BlessExpressionOptions {
    src: string;
    /** what the picture shows; the caption does not replace it */
    alt: string;
    caption?: string;
    /** who made the picture */
    credit?: string;
    /** a link to the source of the picture */
    creditHref?: string;
    /** `wide` grows past the text column a little, `full` takes the whole width */
    width?: "normal" | "wide" | "full";
    labels?: Partial<BlessFigureLabels>;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFigure.css";

  let {
    expression,
    expressionMotion,
    src,
    alt,
    caption,
    credit,
    creditHref,
    width = "normal",
    labels,
    class: className = "",
    children,
    ...rest
  }: BlessFigureProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFigure");
  const text = $derived<BlessFigureLabels>({
    credit: (w: string) => `Photo: ${w}`,
    ...(pack() as Partial<BlessFigureLabels>),
    ...labels,
  });
</script>

<figure
  class={["bless-figure", `is-${width}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <img class="bless-figure__img" {src} {alt} loading="lazy" />
  {#if caption || credit || children}
    <figcaption class="bless-figure__caption">
      {#if children}
        {@render children()}
      {:else if caption}
        {caption}
      {/if}
      {#if credit}
        <span class="bless-figure__credit">
          {#if creditHref}
            <a href={creditHref}>{text.credit(credit)}</a>
          {:else}
            {text.credit(credit)}
          {/if}
        </span>
      {/if}
    </figcaption>
  {/if}
</figure>
