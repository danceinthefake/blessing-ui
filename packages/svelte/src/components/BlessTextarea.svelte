<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTextareaProps extends BlessExpressionOptions {
    id?: string;
    value?: string;
    rows?: number;
    /** grow with content (field-sizing: content) */
    autogrow?: boolean;
    invalid?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    description?: string;
    error?: string;
    maxlength?: number;
    /** show n / maxlength */
    counter?: boolean;
    class?: string;
    "aria-describedby"?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/field.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessTextarea.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    value = $bindable(""),
    rows = 3,
    autogrow = true,
    invalid = false,
    disabled = false,
    readonly = false,
    description,
    error,
    maxlength,
    counter = false,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    ...rest
  }: BlessTextareaProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();

  const isInvalid = $derived(Boolean(invalid || error || fs.invalid));
  const descId = $derived(`${fieldId()}-desc`);
  const errId = $derived(`${fieldId()}-err`);
  // the count is announced only near the limit; a live count on every keystroke is noise
  const near = $derived(
    Boolean(maxlength && maxlength - String(value).length <= Math.max(10, maxlength * 0.1)),
  );
  const describedby = $derived(
    joinIds(description && descId, error && errId, fs.describedby, ariaDescribedby),
  );
</script>

<div
  {...appearance}
  class={[
    "bless-textarea",
    isInvalid ? "bless-textarea--invalid" : "",
    disabled ? "bless-textarea--disabled" : "",
    autogrow ? "bless-textarea--autogrow" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
>
  <div class="bless-textarea__field bless-lean--field">
    <textarea
      {...rest}
      id={fieldId()}
      bind:value
      {rows}
      {disabled}
      {readonly}
      {maxlength}
      class="bless-textarea__control"
      aria-invalid={isInvalid ? "true" : undefined}
      aria-describedby={describedby}></textarea>
  </div>
  <div class="bless-textarea__foot">
    {#if description}
      <p id={descId} class="bless-textarea__description">{description}</p>
    {/if}
    {#if error}
      <p id={errId} class="bless-textarea__error" role="alert">{error}</p>
    {/if}
    {#if counter && maxlength}
      <span class="bless-textarea__counter" aria-live={near ? "polite" : "off"}>
        {String(value).length} / {maxlength}
      </span>
    {/if}
  </div>
</div>
