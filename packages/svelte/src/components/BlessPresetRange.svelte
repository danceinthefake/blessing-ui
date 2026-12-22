<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRangePreset {
    label: string;
    range: [string, string];
  }

  const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

  export function defaultPresets(
    today: string,
    names: Record<"today" | "yesterday" | "last7" | "last30" | "thisMonth" | "lastMonth", string>,
  ): BlessRangePreset[] {
    const t = Date.parse(`${today}T00:00:00Z`);
    const day = 86_400_000;
    const d = new Date(t);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    return [
      { label: names.today, range: [today, today] },
      { label: names.yesterday, range: [iso(t - day), iso(t - day)] },
      { label: names.last7, range: [iso(t - 6 * day), today] },
      { label: names.last30, range: [iso(t - 29 * day), today] },
      { label: names.thisMonth, range: [iso(Date.UTC(y, m, 1)), today] },
      { label: names.lastMonth, range: [iso(Date.UTC(y, m - 1, 1)), iso(Date.UTC(y, m, 0))] },
    ];
  }

  export interface BlessPresetRangeLabels {
    presets: string;
    today: string;
    yesterday: string;
    last7: string;
    last30: string;
    thisMonth: string;
    lastMonth: string;
    none: string;
  }

  export interface BlessPresetRangeProps extends BlessExpressionOptions {
    presets?: BlessRangePreset[];
    today?: string;
    locale?: string;
    weekStart?: 0 | 1;
    labels?: Partial<BlessPresetRangeLabels>;
    value?: [string, string] | undefined;
    onchange?: (value: [string, string] | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessCalendar from "./BlessCalendar.svelte";
  import "@blessing-ui/core/styles/components/BlessPresetRange.css";

  let {
    expression,
    expressionMotion,
    presets: presetsProp,
    today: todayProp,
    locale = "en",
    weekStart = 1,
    labels,
    value = $bindable<[string, string] | undefined>(undefined),
    onchange,
    class: className = "",
    ...rest
  }: BlessPresetRangeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPresetRange");
  const text = $derived<BlessPresetRangeLabels & Record<string, string>>({
    presets: "Quick ranges",
    today: "Today",
    yesterday: "Yesterday",
    last7: "Last 7 days",
    last30: "Last 30 days",
    thisMonth: "This month",
    lastMonth: "Last month",
    none: "No dates chosen",
    ...(pack() as Partial<BlessPresetRangeLabels>),
    ...labels,
  });

  let local = $state<string | undefined>();
  $effect(() => {
    const d = new Date();
    local = iso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  });

  const day = $derived(todayProp ?? local);
  const list = $derived(
    presetsProp ??
      (day
        ? defaultPresets(day, {
            today: text.today,
            yesterday: text.yesterday,
            last7: text.last7,
            last30: text.last30,
            thisMonth: text.thisMonth,
            lastMonth: text.lastMonth,
          })
        : []),
  );

  const same = (p: BlessRangePreset) => value?.[0] === p.range[0] && value?.[1] === p.range[1];

  const summary = $derived.by(() => {
    if (!value) return text.none;
    const f = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
    const [a, b] = value.map((x) => f.format(new Date(`${x}T00:00:00Z`)));
    return a === b ? a! : `${a} – ${b}`;
  });

  const month = $derived(value?.[0]?.slice(0, 7));

  function pickRange(r: [string, string]) {
    value = r;
    onchange?.(r);
  }
</script>

<div
  class={["bless-presetrange", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-presetrange__presets" role="group" aria-label={text.presets}>
    {#each list as p (p.label)}
      <button
        type="button"
        class="bless-presetrange__preset"
        aria-pressed={same(p)}
        onclick={() => pickRange([...p.range])}
      >
        {p.label}
      </button>
    {/each}
  </div>
  <div class="bless-presetrange__main">
    <p class="bless-presetrange__summary" role="status">{summary}</p>
    {#key month}
      <BlessCalendar
        bind:value
        range
        {month}
        {locale}
        {weekStart}
        onchange={() => onchange?.(value)}
      />
    {/key}
  </div>
</div>
