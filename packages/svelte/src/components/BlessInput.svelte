<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessInputProps extends BlessExpressionOptions {
    id?: string;
    value?: string | number;
    type?: string;
    size?: "sm" | "md" | "lg";
    invalid?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    /** text under the field; also wired via aria-describedby */
    description?: string;
    /** error text; sets aria-invalid */
    error?: string;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (value: string | number) => void;
    onblur?: (event: FocusEvent) => void;
    prefix?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/field.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessInput.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    value = $bindable<string | number>(""),
    type = "text",
    size = "md",
    invalid = false,
    disabled = false,
    readonly = false,
    description,
    error,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    onblur,
    prefix,
    suffix,
    ...rest
  }: BlessInputProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();

  const controlId = $derived(fieldId());
  const isInvalid = $derived(Boolean(invalid || error || fs.invalid));
  const describedby = $derived(
    joinIds(
      description && `${controlId}-desc`,
      error && `${controlId}-err`,
      fs.describedby,
      ariaDescribedby,
    ),
  );
  const descId = $derived(`${controlId}-desc`);
  const errId = $derived(`${controlId}-err`);

  export function id() {
    return fieldId();
  }

  function onInput(e: Event) {
    const v = (e.currentTarget as HTMLInputElement).value;
    value = type === "number" ? Number(v) : v;
    onchange?.(value);
  }
</script>

<div
  {...appearance}
  class={[
    "bless-input",
    `bless-input--${size}`,
    isInvalid ? "bless-input--invalid" : "",
    disabled ? "bless-input--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ")}
>
  <div class="bless-input__field bless-lean--field">
    {#if prefix}
      <span class="bless-input__affix bless-input__affix--prefix">{@render prefix()}</span>
    {/if}
    <input
      {...rest}
      id={controlId}
      {type}
      {disabled}
      {readonly}
      class={["bless-input__control", className].filter(Boolean).join(" ")}
      value={String(value)}
      aria-invalid={isInvalid ? "true" : undefined}
      aria-describedby={describedby}
      oninput={onInput}
      {onblur}
    />
    {#if suffix}
      <span class="bless-input__affix bless-input__affix--suffix">{@render suffix()}</span>
    {/if}
  </div>
  {#if description}
    <p id={descId} class="bless-input__description">{description}</p>
  {/if}
  {#if error}
    <p id={errId} class="bless-input__error" role="alert">{error}</p>
  {/if}
</div>
