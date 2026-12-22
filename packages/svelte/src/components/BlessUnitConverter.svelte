<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessUnit {
    id: string;
    name: string;
    perBase: number;
  }

  export function splitUnits(base: number, units: BlessUnit[]) {
    let rest = Math.round(base * 1e6) / 1e6;
    const parts: { unit: BlessUnit; count: number }[] = [];
    for (const u of [...units].sort((a, b) => b.perBase - a.perBase)) {
      const count = Math.floor(rest / u.perBase + 1e-9);
      if (count > 0) {
        parts.push({ unit: u, count });
        rest -= count * u.perBase;
      }
    }
    return { parts, rest: Math.round(rest * 1e6) / 1e6 };
  }

  export interface BlessUnitConverterProps extends BlessExpressionOptions {
    units: BlessUnit[];
    amount?: number;
    from?: string;
    to?: string;
    locale?: string;
    labels?: Partial<{
      amount: string;
      from: string;
      to: string;
      swap: string;
      result: string;
      split: string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessUnitConverter.css";

  let {
    expression,
    expressionMotion,
    units,
    amount = $bindable(1),
    from = $bindable<string | undefined>(),
    to = $bindable<string | undefined>(),
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessUnitConverterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessUnitConverter");
  const text = $derived({
    amount: "Amount",
    from: "From",
    to: "To",
    swap: "Swap the units",
    result: "Result",
    split: "In whole units",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }));
  const byId = (id?: string) => units.find((u) => u.id === id);
  const fromUnit = $derived(byId(from) ?? units[0]);
  const toUnit = $derived(byId(to) ?? units.at(-1));
  const base = $derived(amount * (fromUnit?.perBase ?? 1));
  const result = $derived(toUnit ? base / toUnit.perBase : 0);
  const split = $derived(splitUnits(base, units));

  const splitText = $derived.by(() => {
    const parts = split.parts.map((p) => `${num.format(p.count)} ${p.unit.name}`);
    const smallest = [...units].sort((a, b) => a.perBase - b.perBase)[0];
    if (split.rest > 0 && smallest) {
      parts.push(`${num.format(split.rest / smallest.perBase)} ${smallest.name}`);
    }
    return parts.join(", ") || "0";
  });

  function swap() {
    const f = fromUnit?.id;
    from = toUnit?.id;
    to = f;
  }
</script>

<div class={["bless-units", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-units__row">
    <label class="bless-units__field">
      <span>{text.amount}</span>
      <input
        type="number"
        min="0"
        step="any"
        value={amount}
        oninput={(e) => {
          amount = Math.max(0, (e.currentTarget as HTMLInputElement).valueAsNumber || 0);
        }}
      />
    </label>
    <label class="bless-units__field">
      <span>{text.from}</span>
      <select
        value={fromUnit?.id}
        onchange={(e) => {
          from = (e.currentTarget as HTMLSelectElement).value;
        }}
      >
        {#each units as u (u.id)}
          <option value={u.id}>{u.name}</option>
        {/each}
      </select>
    </label>
    <button
      type="button"
      class="bless-units__swap"
      aria-label={text.swap}
      title={text.swap}
      onclick={swap}
    >
      ⇄
    </button>
    <label class="bless-units__field">
      <span>{text.to}</span>
      <select
        value={toUnit?.id}
        onchange={(e) => {
          to = (e.currentTarget as HTMLSelectElement).value;
        }}
      >
        {#each units as u (u.id)}
          <option value={u.id}>{u.name}</option>
        {/each}
      </select>
    </label>
  </div>
  <output class="bless-units__result" aria-label={text.result} aria-live="polite">
    {num.format(amount)}
    {fromUnit?.name} =
    <strong>{num.format(result)} {toUnit?.name}</strong>
  </output>
  <p class="bless-units__split"><span>{text.split}:</span> {splitText}</p>
</div>
