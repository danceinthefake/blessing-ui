<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessProductionCounterLabels {
    title: string;
    good: string;
    scrap: string;
    addGood: string;
    addScrap: string;
    undo: string;
    target: (n: string) => string;
    yield: (percent: string) => string;
    said: (good: string, scrap: string) => string;
  }

  export interface BlessProductionCounterProps extends BlessExpressionOptions {
    target?: number;
    locale?: string;
    labels?: Partial<BlessProductionCounterLabels>;
    good?: number;
    scrap?: number;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessProductionCounter.css";

  let {
    expression,
    expressionMotion,
    target,
    locale = "en",
    labels,
    good = $bindable(0),
    scrap = $bindable(0),
    class: className = "",
    ...rest
  }: BlessProductionCounterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessProductionCounter");
  const text = $derived<BlessProductionCounterLabels>({
    title: "Production count",
    good: "Good",
    scrap: "Scrap",
    addGood: "+1 Good",
    addScrap: "+1 Scrap",
    undo: "Undo the last count",
    target: (n: string) => `of ${n}`,
    yield: (p: string) => `Yield ${p}`,
    said: (g: string, s: string) => `${g} good, ${s} scrap`,
    ...(pack() as Partial<BlessProductionCounterLabels>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale));
  const pct = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }),
  );
  let history = $state<("good" | "scrap")[]>([]);
  let said = $state("");

  function set(g: number, sc: number) {
    good = g;
    scrap = sc;
    said = text.said(num.format(g), num.format(sc));
  }
  function count(kind: "good" | "scrap") {
    history.push(kind);
    set(good + (kind === "good" ? 1 : 0), scrap + (kind === "scrap" ? 1 : 0));
  }
  function undo() {
    const last = history.pop();
    if (!last) return;
    set(
      Math.max(0, good - (last === "good" ? 1 : 0)),
      Math.max(0, scrap - (last === "scrap" ? 1 : 0)),
    );
  }

  const total = $derived(good + scrap);
  const share = $derived(target ? Math.min(1, good / target) : 0);
</script>

<section
  class={["bless-prodcount", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-prodcount__numbers">
    <div class="bless-prodcount__num is-good">
      <span class="bless-prodcount__label">{text.good}</span>
      <strong>{num.format(good)}</strong>
      {#if target}<span class="bless-prodcount__target">
          {text.target(num.format(target))}
        </span>{/if}
    </div>
    <div class="bless-prodcount__num is-scrap">
      <span class="bless-prodcount__label">{text.scrap}</span>
      <strong>{num.format(scrap)}</strong>
      <span class="bless-prodcount__target">
        {text.yield(total ? pct.format(good / total) : "—")}
      </span>
    </div>
  </div>
  {#if target}
    <div class="bless-prodcount__track" aria-hidden="true">
      <span style={`inline-size: ${share * 100}%`}></span>
    </div>
  {/if}
  <div class="bless-prodcount__buttons">
    <button type="button" class="bless-prodcount__btn is-good" onclick={() => count("good")}>
      {text.addGood}
    </button>
    <button type="button" class="bless-prodcount__btn is-scrap" onclick={() => count("scrap")}>
      {text.addScrap}
    </button>
  </div>
  <button type="button" class="bless-prodcount__undo" disabled={!history.length} onclick={undo}>
    ↶ {text.undo}
  </button>
  <span class="bless-sr" role="status">{said}</span>
</section>
