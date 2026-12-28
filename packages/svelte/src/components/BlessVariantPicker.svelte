<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVariantValue {
    value: string;
    label: string;
    color?: string;
    soldOut?: boolean;
  }

  export interface BlessVariantOption {
    key: string;
    name: string;
    values: BlessVariantValue[];
  }

  export interface BlessVariantPickerProps extends BlessExpressionOptions {
    options: BlessVariantOption[];
    value?: Record<string, string>;
    labels?: Partial<{ soldOut: string }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessVariantPicker.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    options,
    value = $bindable<Record<string, string>>({}),
    labels,
    class: className = "",
    ...rest
  }: BlessVariantPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessVariantPicker");
  const text = $derived({
    soldOut: "sold out",
    ...(pack() as Partial<{ soldOut: string }>),
    ...labels,
  });

  const uid = $props.id();

  function chosen(o: BlessVariantOption) {
    return o.values.find((v) => v.value === value[o.key]);
  }

  function pick(o: BlessVariantOption, v: BlessVariantValue) {
    value = { ...value, [o.key]: v.value };
  }
</script>

<div
  class={["bless-variant", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each options as o (o.key)}
    <fieldset class="bless-variant__group">
      <legend class="bless-variant__legend">
        {o.name}{#if chosen(o)}<span class="bless-variant__chosen">: {chosen(o)!.label}</span>{/if}
      </legend>
      <div class="bless-variant__values">
        {#each o.values as v (v.value)}
          {@const sel = value[o.key] === v.value}
          <label
            class={["bless-variant__value", v.color ? "is-swatch" : "", v.soldOut ? "is-sold" : ""]
              .filter(Boolean)
              .join(" ")}
            title={v.soldOut ? `${v.label}, ${text.soldOut}` : v.label}
          >
            <input
              type="radio"
              class="bless-variant__input"
              name={`${uid}-${o.key}`}
              value={v.value}
              checked={sel}
              disabled={v.soldOut}
              onchange={() => pick(o, v)}
            />
            {#if v.color}
              <span class="bless-variant__swatch" style:background={v.color} aria-hidden="true"
              ></span>
            {/if}
            <span class={v.color ? "bless-sr" : "bless-variant__label"}>{v.label}</span>
            {#if v.soldOut}
              <span class="bless-sr">, {text.soldOut}</span>
            {/if}
          </label>
        {/each}
      </div>
    </fieldset>
  {/each}
</div>
