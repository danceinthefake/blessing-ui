<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessMeasureKind = "length" | "mass" | "volume" | "temperature";

  export const MEASURES: Record<
    Exclude<BlessMeasureKind, "temperature">,
    Record<string, number>
  > = {
    length: {
      millimeter: 0.001,
      centimeter: 0.01,
      meter: 1,
      kilometer: 1000,
      inch: 0.0254,
      foot: 0.3048,
      yard: 0.9144,
      mile: 1609.344,
    },
    mass: { gram: 0.001, kilogram: 1, ounce: 0.028349523125, pound: 0.45359237, stone: 6.35029318 },
    volume: {
      milliliter: 0.001,
      liter: 1,
      "fluid-ounce": 0.0295735295625,
      cup: 0.2365882365,
      gallon: 3.785411784,
    },
  };

  const TEMPS = ["celsius", "fahrenheit", "kelvin"];

  export function convertMeasure(value: number, from: string, to: string): number {
    if (TEMPS.includes(from)) {
      const c =
        from === "fahrenheit" ? ((value - 32) * 5) / 9 : from === "kelvin" ? value - 273.15 : value;
      return to === "fahrenheit" ? (c * 9) / 5 + 32 : to === "kelvin" ? c + 273.15 : c;
    }
    const table = Object.values(MEASURES).find((t) => from in t && to in t);
    if (!table) throw new Error(`Cannot convert ${from} to ${to}`);
    return (value * table[from]!) / table[to]!;
  }

  export interface BlessMeasureConverterLabels {
    length: string;
    mass: string;
    volume: string;
    temperature: string;
    kind: string;
    amount: string;
    from: string;
    to: string;
    swap: string;
    cup: string;
    kelvin: string;
  }

  export interface BlessMeasureConverterProps extends BlessExpressionOptions {
    locale?: string;
    kind?: BlessMeasureKind;
    amount?: number;
    from?: string;
    to?: string;
    labels?: Partial<BlessMeasureConverterLabels>;
    class?: string;
    [key: string]: unknown;
  }

  const KINDS: BlessMeasureKind[] = ["length", "mass", "volume", "temperature"];
  const PAIRS: Record<BlessMeasureKind, [string, string]> = {
    length: ["kilometer", "mile"],
    mass: ["kilogram", "pound"],
    volume: ["liter", "gallon"],
    temperature: ["celsius", "fahrenheit"],
  };
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessMeasureConverter.css";

  let {
    expression,
    expressionMotion,
    locale = "en",
    kind = $bindable<BlessMeasureKind>("length"),
    amount = $bindable(1),
    from = $bindable("kilometer"),
    to = $bindable("mile"),
    labels,
    class: className = "",
    ...rest
  }: BlessMeasureConverterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMeasureConverter");
  const text = $derived<BlessMeasureConverterLabels>({
    length: "Length",
    mass: "Mass",
    volume: "Volume",
    temperature: "Temperature",
    kind: "Measure",
    amount: "Amount",
    from: "From",
    to: "To",
    swap: "Swap the units",
    cup: "cups (US)",
    kelvin: "kelvins (K)",
    ...(pack() as Partial<BlessMeasureConverterLabels>),
    ...labels,
  });

  let typed = $state<number | "">(amount);

  $effect(() => {
    typed = amount;
  });

  function onTypedInput() {
    if (typed !== "") amount = typed as number;
  }

  const units = $derived(kind === "temperature" ? TEMPS : Object.keys(MEASURES[kind]));

  $effect(() => {
    if (!units.includes(from) || !units.includes(to)) {
      [from, to] = PAIRS[kind];
    }
  });

  function unitName(u: string) {
    if (u === "kelvin" || u === "cup") return text[u];
    const parts = new Intl.NumberFormat(locale, {
      style: "unit",
      unit: u,
      unitDisplay: "long",
    }).formatToParts(2);
    return parts.find((p) => p.type === "unit")?.value ?? u;
  }

  function show(v: number, u: string) {
    const num = new Intl.NumberFormat(locale, { maximumSignificantDigits: 6 });
    if (u === "kelvin") return `${num.format(v)} K`;
    if (u === "cup") return `${num.format(v)} ${unitName(u)}`;
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: u,
      unitDisplay: "long",
      maximumSignificantDigits: 6,
    }).format(v);
  }

  const result = $derived(typed === "" ? "" : show(convertMeasure(typed, from, to), to));

  function swap() {
    [from, to] = [to, from];
  }
</script>

<div
  class={["bless-measure", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-measure__kinds" role="group" aria-label={text.kind}>
    {#each KINDS as k (k)}
      <button type="button" aria-pressed={kind === k} onclick={() => (kind = k)}>{text[k]}</button>
    {/each}
  </div>
  <div class="bless-measure__row">
    <label class="bless-measure__field">
      <span>{text.amount}</span>
      <input
        bind:value={typed}
        type="number"
        step="any"
        inputmode="decimal"
        oninput={onTypedInput}
      />
    </label>
    <label class="bless-measure__field">
      <span>{text.from}</span>
      <select bind:value={from}>
        {#each units as u (u)}
          <option value={u}>{unitName(u)}</option>
        {/each}
      </select>
    </label>
    <button type="button" class="bless-measure__swap" aria-label={text.swap} onclick={swap}>
      ⇄
    </button>
    <label class="bless-measure__field">
      <span>{text.to}</span>
      <select bind:value={to}>
        {#each units as u (u)}
          <option value={u}>{unitName(u)}</option>
        {/each}
      </select>
    </label>
  </div>
  <output class="bless-measure__result" aria-live="polite">{result}</output>
</div>
