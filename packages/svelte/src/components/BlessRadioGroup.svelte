<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessRadioGroupProps extends BlessExpressionOptions {
    id?: string;
    name?: string;
    label?: string;
    orientation?: "vertical" | "horizontal";
    disabled?: boolean;
    invalid?: boolean;
    value?: string | number;
    onchange?: (value: string | number | undefined) => void;
    labelSlot?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { setContext } from "svelte";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import { radioKey, type RadioGroupContext } from "./radio";
  import "@blessing-ui/core/styles/components/BlessRadioGroup.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    name,
    label,
    orientation = "vertical",
    disabled = false,
    invalid = false,
    value = $bindable<string | number | undefined>(undefined),
    onchange,
    labelSlot,
    children,
    ...rest
  }: BlessRadioGroupProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const invalidNow = $derived(invalid || fs.invalid);

  const ctx: RadioGroupContext = {
    get name() {
      return name ?? generatedId;
    },
    get disabled() {
      return disabled;
    },
    get invalid() {
      return invalidNow;
    },
    get value() {
      return value;
    },
    select(v) {
      value = v;
      onchange?.(v);
    },
  };
  setContext(radioKey, ctx);
</script>

<fieldset
  id={fieldId()}
  class={["bless-radio-group", `bless-radio-group--${orientation}`].join(" ")}
  role="radiogroup"
  {disabled}
  aria-labelledby={label || labelSlot ? undefined : fs.labelledby}
  aria-invalid={invalidNow || undefined}
  aria-describedby={fs.describedby}
  {...rest}
  {...appearance}
>
  {#if label || labelSlot}
    <legend class="bless-radio-group__label">
      {#if labelSlot}
        {@render labelSlot()}
      {:else}
        {label}
      {/if}
    </legend>
  {/if}
  <div class="bless-radio-group__items">{@render children?.()}</div>
</fieldset>
