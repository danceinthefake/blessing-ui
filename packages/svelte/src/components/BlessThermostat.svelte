<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessThermostatMode = "heat" | "cool" | "auto" | "off";

  export interface BlessThermostatProps extends BlessExpressionOptions {
    current: number;
    value?: number;
    mode?: BlessThermostatMode;
    min?: number;
    max?: number;
    step?: number;
    unit?: "°C" | "°F";
    locale?: string;
    labels?: Partial<
      Record<BlessThermostatMode, string> & {
        title: string;
        target: string;
        now: (t: string) => string;
        lower: string;
        higher: string;
        heating: (t: string) => string;
        cooling: (t: string) => string;
        holding: (t: string) => string;
        stopped: string;
      }
    >;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessKnob from "./BlessKnob.svelte";
  import "@blessing-ui/core/styles/components/BlessThermostat.css";
  import "@blessing-ui/core/styles/sr.css";

  const MODES: BlessThermostatMode[] = ["heat", "cool", "auto", "off"];

  let {
    expression,
    expressionMotion,
    current,
    value = $bindable(22),
    mode = $bindable<BlessThermostatMode>("auto"),
    min = 16,
    max = 30,
    step = 0.5,
    unit = "°C",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessThermostatProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessThermostat");
  const text = $derived({
    title: "Thermostat",
    target: "Target temperature",
    now: (t: string) => `Now ${t}`,
    lower: "Lower",
    higher: "Higher",
    heat: "Heat",
    cool: "Cool",
    auto: "Auto",
    off: "Off",
    heating: (t: string) => `Heating to ${t}`,
    cooling: (t: string) => `Cooling to ${t}`,
    holding: (t: string) => `Holding ${t}`,
    stopped: "The system is off",
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  const uid = $props.id();

  function deg(n: number) {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(n)} ${unit}`;
  }

  function nudge(d: number) {
    value = Math.min(max, Math.max(min, value + d));
  }

  const status = $derived.by(() => {
    const t = deg(value);
    if (mode === "off") return text.stopped;
    const gap = value - current;
    if (gap > 0.25 && mode !== "cool") return text.heating(t);
    if (gap < -0.25 && mode !== "heat") return text.cooling(t);
    return text.holding(t);
  });
</script>

<section
  class={["bless-thermo", `is-${mode}`, className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-thermo__dial">
    <BlessKnob
      bind:value
      {min}
      {max}
      {step}
      size="lg"
      label={text.target}
      format={deg}
      disabled={mode === "off"}
    />
    <p class="bless-thermo__now">{text.now(deg(current))}</p>
  </div>
  <div class="bless-thermo__nudge">
    <button
      type="button"
      aria-label={text.lower}
      disabled={mode === "off" || value <= min}
      onclick={() => nudge(-step)}
    >
      −
    </button>
    <button
      type="button"
      aria-label={text.higher}
      disabled={mode === "off" || value >= max}
      onclick={() => nudge(step)}
    >
      +
    </button>
  </div>
  <p class="bless-thermo__status" role="status">{status}</p>
  <fieldset class="bless-thermo__modes">
    <legend class="bless-sr">{text.title}</legend>
    {#each MODES as m (m)}
      <label class="bless-thermo__mode">
        <input type="radio" name={`${uid}-mode`} value={m} bind:group={mode} />
        <span>{text[m]}</span>
      </label>
    {/each}
  </fieldset>
</section>
