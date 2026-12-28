<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessOption } from "@blessing-ui/core/helpers/select";

  export type { BlessOption };

  export interface BlessSelectOptionGroup<T = string | number> {
    label: string;
    options: BlessOption<T>[];
  }

  export interface BlessSelectProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    id?: string;
    options: Array<BlessOption<T> | BlessSelectOptionGroup<T>>;
    value?: T | undefined;
    placeholder?: string;
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    invalid?: boolean;
    description?: string;
    error?: string;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (value: T | undefined) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number = string | number">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/field.css";
  import "@blessing-ui/core/styles/form-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessSelect.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    options,
    value = $bindable<T | undefined>(undefined),
    placeholder,
    size = "md",
    disabled = false,
    invalid = false,
    description,
    error,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    ...rest
  }: BlessSelectProps<T> = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();

  const id = $derived(fieldId());
  const isInvalid = $derived(Boolean(invalid || error || fs.invalid));
  const describedby = $derived(
    joinIds(description && `${id}-desc`, error && `${id}-err`, fs.describedby, ariaDescribedby),
  );

  function isGroup(o: BlessOption<T> | BlessSelectOptionGroup<T>): o is BlessSelectOptionGroup<T> {
    return "options" in o;
  }

  // The placeholder option needs a real empty value: without one its value is its text, so a
  // `required` select counts as filled and submits "Choose…". It maps to `undefined` in the model.
  function getPicked(): T | "" {
    return value ?? "";
  }

  function setPicked(v: T | "") {
    const next = v === "" ? undefined : v;
    value = next;
    onchange?.(next);
  }
</script>

<div
  {...appearance}
  class={[
    "bless-select",
    `bless-select--${size}`,
    isInvalid ? "bless-select--invalid" : "",
    disabled ? "bless-select--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
>
  <div class="bless-select__field bless-lean--field">
    <select
      {...rest}
      {id}
      bind:value={getPicked, setPicked}
      {disabled}
      class="bless-select__control"
      aria-invalid={isInvalid ? "true" : undefined}
      aria-describedby={describedby}
    >
      {#if placeholder}
        <option value="" disabled hidden>{placeholder}</option>
      {/if}
      {#each options as o (isGroup(o) ? o.label : o.value)}
        {#if isGroup(o)}
          <optgroup label={o.label}>
            {#each o.options as g (g.value)}
              <option value={g.value} disabled={g.disabled}>{g.label}</option>
            {/each}
          </optgroup>
        {:else}
          <option value={o.value} disabled={o.disabled}>{o.label}</option>
        {/if}
      {/each}
    </select>
    <span class="bless-select__chevron" aria-hidden="true"></span>
  </div>
  {#if description}
    <p id={`${id}-desc`} class="bless-select__description">{description}</p>
  {/if}
  {#if error}
    <p id={`${id}-err`} class="bless-select__error" role="alert">{error}</p>
  {/if}
</div>
