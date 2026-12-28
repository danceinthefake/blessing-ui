<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessInputGroupProps extends BlessExpressionOptions {
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    class?: string;
    prefix?: Snippet;
    suffix?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/field.css";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessInputGroup.css";

  let {
    expression,
    expressionMotion,
    size = "md",
    disabled = false,
    class: className = "",
    prefix,
    suffix,
    children,
    ...rest
  }: BlessInputGroupProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));
</script>

<fieldset
  class={[
    "bless-input-group",
    "bless-lean--field",
    `bless-input-group--${size}`,
    disabled ? "bless-input-group--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {disabled}
  {...rest}
  {...expressionFrame()}
>
  {#if prefix}
    <span class="bless-input-group__addon bless-input-group__addon--prefix">
      {@render prefix()}
    </span>
  {/if}
  <div class="bless-input-group__control">{@render children?.()}</div>
  {#if suffix}
    <span class="bless-input-group__addon bless-input-group__addon--suffix">
      {@render suffix()}
    </span>
  {/if}
</fieldset>
