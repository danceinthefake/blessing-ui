<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessSleepStage = "awake" | "rem" | "light" | "deep";

  export interface BlessSleepSpan {
    stage: BlessSleepStage;
    start: string;
    end: string;
  }

  const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number) as [number, number];
    return h * 60 + m;
  };

  export function sleepSpans(spans: BlessSleepSpan[]) {
    const first = spans[0] ? toMin(spans[0].start) : 0;
    const at = (t: string) => {
      const m = toMin(t);
      return m < first ? m + 1440 - first : m - first;
    };
    return spans.map((s) => {
      const from = at(s.start);
      let to = at(s.end);
      if (to < from) to += 1440;
      return { ...s, from, to };
    });
  }

  export interface BlessSleepChartLabels extends Record<BlessSleepStage, string> {
    title: string;
    total: (time: string) => string;
    hours: (h: number, m: number) => string;
  }

  export interface BlessSleepChartProps extends BlessExpressionOptions {
    spans: BlessSleepSpan[];
    height?: number;
    labels?: Partial<BlessSleepChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/components/BlessSleepChart.css";

  const ROWS: BlessSleepStage[] = ["awake", "rem", "light", "deep"];
  const COLOR: Record<BlessSleepStage, string> = {
    awake: "chart-4",
    rem: "chart-2",
    light: "chart-1",
    deep: "chart-3",
  };
  const PAD = { l: 56, r: 8, t: 8, b: 22 };

  let {
    expression,
    expressionMotion,
    spans,
    height = 180,
    labels,
    class: className = "",
    ...rest
  }: BlessSleepChartProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSleepChart");
  const text = $derived<BlessSleepChartLabels>({
    title: "Sleep",
    awake: "Awake",
    rem: "REM",
    light: "Light",
    deep: "Deep",
    total: (t: string) => `Asleep ${t}`,
    hours: (h: number, m: number) => (h ? `${h} h ${m} min` : `${m} min`),
    ...(pack() as Partial<BlessSleepChartLabels>),
    ...labels,
  });

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const list = $derived(sleepSpans(spans));
  const end = $derived(Math.max(1, ...list.map((s) => s.to)));
  const x = $derived(scale([0, end], [PAD.l, width.value - PAD.r]));
  const rowH = $derived((height - PAD.t - PAD.b) / ROWS.length);
  const y = (s: BlessSleepStage) => PAD.t + ROWS.indexOf(s) * rowH;
  const dur = (m: number) => text.hours(Math.floor(m / 60), Math.round(m % 60));

  const totals = $derived(
    ROWS.map((s) => ({
      stage: s,
      min: list.filter((x) => x.stage === s).reduce((n, x) => n + x.to - x.from, 0),
    })),
  );

  const asleep = $derived(totals.filter((t) => t.stage !== "awake").reduce((n, t) => n + t.min, 0));

  const ticks = $derived.by(() => {
    const [h, m] = (spans[0]?.start ?? "00:00").split(":").map(Number) as [number, number];
    const start = h * 60 + m;
    const out: { at: number; label: string }[] = [];
    for (let k = (60 - (start % 60)) % 60; k <= end; k += 60)
      out.push({
        at: k,
        label: `${String(Math.floor((start + k) / 60) % 24).padStart(2, "0")}:00`,
      });
    return out;
  });

  const summary = $derived(
    `${text.total(dur(asleep))}. ${totals.map((t) => `${text[t.stage]} ${dur(t.min)}`).join(", ")}.`,
  );
</script>

<figure
  class={["bless-sleep", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div bind:this={box} class="bless-sleep__box">
    <svg width={width.value} {height} role="img" aria-label="{text.title}: {summary}">
      {#each ROWS as s (s)}
        <g>
          <line
            x1={PAD.l}
            x2={width.value - PAD.r}
            y1={y(s) + rowH}
            y2={y(s) + rowH}
            class="bless-sleep__grid"
          />
          <text x={PAD.l - 6} y={y(s) + rowH / 2} class="bless-sleep__row">{text[s]}</text>
        </g>
      {/each}
      {#each list as seg, i (i)}
        <rect
          x={x(seg.from)}
          y={y(seg.stage) + 3}
          width={Math.max(1, x(seg.to) - x(seg.from))}
          height={rowH - 6}
          fill={chartColor(COLOR[seg.stage], 0)}
        />
      {/each}
      {#each ticks as t (t.at)}
        <text x={x(t.at)} y={height - 6} class="bless-sleep__tick">{t.label}</text>
      {/each}
    </svg>
  </div>
  <figcaption class="bless-sleep__totals">
    <strong>{text.total(dur(asleep))}</strong>
    {#each totals as t (t.stage)}
      <span class="bless-sleep__total">
        <span
          class="bless-sleep__key"
          style:background={chartColor(COLOR[t.stage], 0)}
          aria-hidden="true"
        ></span>
        {text[t.stage]}
        {dur(t.min)}
      </span>
    {/each}
  </figcaption>
</figure>
