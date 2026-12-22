<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessFeature {
    title: string;
    text: string;
    /** a link to read more about the feature */
    href?: string;
  }

  export interface BlessFeatureGridProps extends BlessExpressionOptions {
    features: BlessFeature[];
    /** the most columns on a wide screen */
    columns?: 2 | 3 | 4;
    class?: string;
    /** an icon for each feature, often an SVG */
    icon?: Snippet<[{ feature: BlessFeature; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessFeatureGrid.css";

  let {
    expression,
    expressionMotion,
    features,
    columns = 3,
    class: className = "",
    icon,
    ...rest
  }: BlessFeatureGridProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<ul
  class={["bless-stagger", "bless-features", className].filter(Boolean).join(" ")}
  role="list"
  style:--_cols={columns}
  {...rest}
  {...expressionFrame()}
>
  {#each features as f, i (f.title)}
    <li class="bless-features__item">
      {#if icon}
        <span class="bless-features__icon" aria-hidden="true">
          {@render icon({ feature: f, index: i })}
        </span>
      {/if}
      <h3 class="bless-features__title">
        {#if f.href}
          <a href={f.href}>{f.title}</a>
        {:else}
          {f.title}
        {/if}
      </h3>
      <div class="bless-features__text">{f.text}</div>
    </li>
  {/each}
</ul>
