<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessTraceStatus = "ok" | "error" | "running";

  export interface BlessTraceStep {
    id: string;
    name: string;
    kind: string;
    status: BlessTraceStatus;
    start: number;
    duration: number;
    input?: string;
    output?: string;
    children?: BlessTraceStep[];
  }

  export interface BlessRunTraceLabels extends Partial<Record<BlessTraceStatus, string>> {
    summary?: (steps: number, time: string, errors: number) => string;
    input?: string;
    output?: string;
  }

  export interface BlessRunTraceProps extends BlessExpressionOptions {
    steps: BlessTraceStep[];
    locale?: string;
    labels?: BlessRunTraceLabels;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessRunTrace.css";

  const MARK: Record<BlessTraceStatus, string> = { ok: "✓", error: "✕", running: "◐" };

  let {
    expression,
    expressionMotion,
    steps,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessRunTraceProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRunTrace");
  const text = $derived({
    ok: "done",
    error: "error",
    running: "running",
    summary: (n: number, t: string, e: number) =>
      `${n} steps · ${t}${e ? ` · ${e === 1 ? "1 error" : `${e} errors`}` : ""}`,
    input: "Input",
    output: "Output",
    ...(pack() as BlessRunTraceLabels),
    ...labels,
  });

  type Row = BlessTraceStep & { depth: number };

  const rows = $derived.by(() => {
    const out: Row[] = [];
    const walk = (list: BlessTraceStep[], depth: number) => {
      for (const s of list) {
        out.push({ ...s, depth });
        if (s.children) walk(s.children, depth + 1);
      }
    };
    walk(steps, 0);
    return out;
  });

  const total = $derived(Math.max(1, ...rows.map((r) => r.start + r.duration)));
  const errors = $derived(rows.filter((r) => r.status === "error").length);

  function time(ms: number) {
    const s = ms >= 1000;
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: s ? "second" : "millisecond",
      unitDisplay: "narrow",
      maximumFractionDigits: s ? 1 : 0,
    }).format(s ? ms / 1000 : ms);
  }
</script>

<div class={["bless-trace", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-trace__summary">{text.summary(rows.length, time(total), errors)}</div>
  <ol class="bless-trace__list" role="list">
    {#each rows as r (r.id)}
      <li class={`is-${r.status}`}>
        <details class="bless-trace__step" style={`--_depth: ${r.depth}`}>
          <summary class="bless-disclosure bless-trace__sum">
            <div class="bless-trace__row">
              <span class="bless-trace__name">
                <span class="bless-trace__mark" aria-hidden="true">{MARK[r.status]}</span>
                {r.name}
                <span class="bless-trace__kind">{r.kind}</span>
                <span class="bless-trace__status">{text[r.status]}</span>
              </span>
              <span class="bless-trace__lane" aria-hidden="true">
                <span
                  style={`inset-inline-start: ${(r.start / total) * 100}%; inline-size: max(2px, ${(r.duration / total) * 100}%)`}
                ></span>
              </span>
              <span class="bless-trace__time">{time(r.duration)}</span>
            </div>
          </summary>
          <div class="bless-trace__io">
            {#if r.input}
              <div class="bless-trace__label">{text.input}</div>
              <pre>{r.input}</pre>
            {/if}
            {#if r.output}
              <div class="bless-trace__label">{text.output}</div>
              <pre>{r.output}</pre>
            {/if}
          </div>
        </details>
      </li>
    {/each}
  </ol>
</div>
