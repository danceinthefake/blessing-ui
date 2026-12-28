<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSwitchProps extends BlessExpressionOptions {
    id?: string;
    checked?: boolean;
    disabled?: boolean;
    size?: "sm" | "md";
    labelPosition?: "end" | "start";
    class?: string;
    "aria-describedby"?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/choice.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessSwitch.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    checked = $bindable(false),
    disabled = false,
    size = "md",
    labelPosition = "end",
    class: className = "",
    "aria-describedby": ariaDescribedby,
    children,
    ...rest
  }: BlessSwitchProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const describedby = $derived(joinIds(fs.describedby, ariaDescribedby));
</script>

<label
  {...appearance}
  class={[
    "bless-switch",
    `bless-switch--${size}`,
    disabled ? "bless-switch--disabled" : "",
    labelPosition === "start" ? "bless-switch--start" : "",
    fs.invalid ? "bless-switch--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  for={fieldId()}
>
  <input
    {...rest}
    id={fieldId()}
    type="checkbox"
    role="switch"
    bind:checked
    {disabled}
    class="bless-switch__input"
    aria-invalid={fs.invalid || undefined}
    aria-describedby={describedby}
  />
  <span class="bless-switch__track" aria-hidden="true">
    <span class="bless-switch__thumb"></span>
  </span>
  {#if children}
    <span class="bless-switch__label">{@render children()}</span>
  {/if}
</label>
