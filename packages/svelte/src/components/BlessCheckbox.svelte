<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCheckboxProps extends BlessExpressionOptions {
    id?: string;
    /** boolean for a standalone box, or an array of selected values when paired with `value` */
    checked?: boolean | Array<string | number>;
    value?: string | number;
    indeterminate?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    description?: string;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (checked: boolean | Array<string | number>) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/choice.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessCheckbox.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    checked = $bindable<boolean | Array<string | number>>(false),
    value,
    indeterminate = false,
    disabled = false,
    invalid = false,
    description,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    children,
    ...rest
  }: BlessCheckboxProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const invalidNow = $derived(invalid || fs.invalid);
  // every description the box has: its own line, the field's error, and one passed in
  const describedby = $derived(
    joinIds(description && `${fieldId()}-desc`, fs.describedby, ariaDescribedby),
  );
  const isChecked = $derived(
    Array.isArray(checked) ? value !== undefined && checked.includes(value) : Boolean(checked),
  );

  function handleChange(e: Event) {
    const nextChecked = (e.currentTarget as HTMLInputElement).checked;
    if (Array.isArray(checked)) {
      if (value === undefined) return;
      checked = nextChecked
        ? checked.includes(value)
          ? checked
          : [...checked, value]
        : checked.filter((item) => item !== value);
    } else {
      checked = nextChecked;
    }
    onchange?.(checked);
  }
</script>

<label
  {...appearance}
  class={[
    "bless-checkbox",
    disabled ? "bless-checkbox--disabled" : "",
    invalidNow ? "bless-checkbox--invalid" : "",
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
    checked={isChecked}
    {value}
    {disabled}
    {indeterminate}
    class="bless-checkbox__input"
    aria-invalid={invalidNow || undefined}
    aria-describedby={describedby}
    onchange={handleChange}
  />
  <span class="bless-checkbox__box" aria-hidden="true">
    <svg viewBox="0 0 16 16" class="bless-checkbox__check"><path d="M3 8.5l3 3 7-7" /></svg>
    <span class="bless-checkbox__mixed"></span>
  </span>
  {#if children || description}
    <span class="bless-checkbox__text">
      <span class="bless-checkbox__label">{@render children?.()}</span>
      {#if description}
        <span id={`${fieldId()}-desc`} class="bless-checkbox__description">{description}</span>
      {/if}
    </span>
  {/if}
</label>
