<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessRadioProps extends BlessExpressionOptions {
    value: string | number;
    id?: string;
    checked?: boolean;
    disabled?: boolean;
    description?: string;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (value: string | number) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/choice.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { getContext } from "svelte";
  import { joinIds, useFieldId } from "../runes/useFieldId.svelte";
  import { radioKey, type RadioGroupContext } from "./radio";
  import "@blessing-ui/core/styles/components/BlessRadio.css";

  let {
    expression,
    expressionMotion,
    value,
    id: idProp,
    checked,
    disabled = false,
    description,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    children,
    ...rest
  }: BlessRadioProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const group = getContext<RadioGroupContext | undefined>(radioKey);

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const describedby = $derived(joinIds(description && `${fieldId()}-desc`, ariaDescribedby));

  function handleChange() {
    group?.select(value);
    onchange?.(value);
  }
</script>

<label
  {...appearance}
  class={[
    "bless-radio",
    disabled ? "bless-radio--disabled" : "",
    group?.invalid ? "bless-radio--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  for={fieldId()}
>
  <input
    {...rest}
    id={fieldId()}
    type="radio"
    name={group?.name}
    {value}
    checked={group ? group.value === value : checked}
    disabled={disabled || group?.disabled}
    class="bless-radio__input"
    aria-describedby={describedby}
    onchange={handleChange}
  />
  <span class="bless-radio__dot" aria-hidden="true"></span>
  {#if children || description}
    <span class="bless-radio__text">
      <span class="bless-radio__label">{@render children?.()}</span>
      {#if description}
        <span id={`${fieldId()}-desc`} class="bless-radio__description">{description}</span>
      {/if}
    </span>
  {/if}
</label>
