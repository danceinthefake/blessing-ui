<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessDescriptionItem {
    label: string;
    /** plain text; use the `value` snippet for anything richer */
    value?: string | number;
  }

  export interface BlessDescriptionsProps extends BlessExpressionOptions {
    items: BlessDescriptionItem[];
    /** the most columns; a column is never narrower than `--bless-descriptions-min` (12rem) */
    columns?: number;
    /** lines between the pairs, as one plate */
    bordered?: boolean;
    class?: string;
    value?: Snippet<[{ item: BlessDescriptionItem; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessDescriptions.css";

  let {
    expression,
    expressionMotion,
    items,
    columns = 1,
    bordered = false,
    class: className = "",
    value,
    ...rest
  }: BlessDescriptionsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<dl
  class={["bless-desc", bordered ? "bless-desc--bordered" : "", className]
    .filter(Boolean)
    .join(" ")}
  style:--_cols={columns}
  {...rest}
  {...expressionFrame()}
>
  {#each items as item, index (index)}
    <div class="bless-desc__item">
      <dt class="bless-desc__label">{item.label}</dt>
      <dd class="bless-desc__value">
        {#if value}
          {@render value({ item, index })}
        {:else}
          {item.value ?? "—"}
        {/if}
      </dd>
    </div>
  {/each}
</dl>
