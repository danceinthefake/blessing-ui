<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSwapProps extends BlessExpressionOptions {
    id?: string;
    label: string;
    checked?: boolean;
    disabled?: boolean;
    effect?: "fade" | "rotate" | "flip";
    class?: string;
    on?: Snippet;
    off?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useFieldId } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessSwap.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    label,
    checked = $bindable(false),
    disabled = false,
    effect = "fade",
    class: className = "",
    on,
    off,
    ...rest
  }: BlessSwapProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
</script>

<label
  for={fieldId()}
  class={[
    "bless-swap",
    `bless-swap--${effect}`,
    checked ? "bless-swap--on" : "",
    disabled ? "bless-swap--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  <input
    {...rest}
    id={fieldId()}
    type="checkbox"
    bind:checked
    class="bless-swap__input"
    {disabled}
    aria-label={label}
  />
  <span class="bless-swap__face bless-swap__face--on" aria-hidden="true">
    {#if on}
      {@render on()}
    {:else}
      ●
    {/if}
  </span>
  <span class="bless-swap__face bless-swap__face--off" aria-hidden="true">
    {#if off}
      {@render off()}
    {:else}
      ○
    {/if}
  </span>
</label>
