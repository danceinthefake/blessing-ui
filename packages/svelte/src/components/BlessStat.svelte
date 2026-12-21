<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessStatLabels {
    up: string;
    down: string;
    flat: string;
  }

  export interface BlessStatProps extends BlessExpressionOptions {
    label: string;
    value: string | number;
    delta?: number | string;
    goodWhen?: "up" | "down";
    deltaUnit?: string;
    data?: number[];
    dataLabel?: string;
    labels?: Partial<BlessStatLabels>;
    class?: string;
    children?: Snippet;
    hint?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSparkline from "./BlessSparkline.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessStat.css";

  const arrow = { up: "▲", down: "▼", flat: "▬" } as const;

  let {
    expression,
    expressionMotion,
    label,
    value,
    delta,
    goodWhen = "up",
    deltaUnit = "%",
    data,
    dataLabel,
    labels,
    class: className = "",
    children,
    hint,
    ...rest
  }: BlessStatProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const uid = $props.id();
  const pack = useLabelPack("BlessStat");
  const words = $derived<BlessStatLabels>({
    up: "Up",
    down: "Down",
    flat: "No change",
    ...(pack() as Partial<BlessStatLabels>),
    ...labels,
  });

  const dir = $derived<"up" | "down" | "flat">(
    typeof delta !== "number" || delta === 0 ? "flat" : delta > 0 ? "up" : "down",
  );
  const bad = $derived(dir !== "flat" && dir !== goodWhen);
  const shown = $derived(
    typeof delta === "number" ? `${Math.abs(delta)}${deltaUnit}` : String(delta ?? ""),
  );
</script>

<div
  class={["bless-stat", className].filter(Boolean).join(" ")}
  role="group"
  aria-labelledby="{uid}-l"
  {...rest}
  {...appearance}
  data-bless-view="stat"
>
  <div id="{uid}-l" class="bless-stat__label">{label}</div>
  <div class="bless-stat__value">
    {#if children}
      {@render children()}
    {:else}
      {value}
    {/if}
  </div>
  {#if delta !== undefined}
    <div
      class={["bless-stat__delta", bad ? "bless-stat__delta--bad" : ""].filter(Boolean).join(" ")}
    >
      <span aria-hidden="true">{arrow[dir]}</span><span class="bless-stat__sr bless-sr">
        {words[dir]}
      </span>
      {shown}
    </div>
  {/if}
  {#if data?.length}
    <BlessSparkline class="bless-stat__trend" {data} label={dataLabel} />
  {/if}
  {#if hint}
    <div class="bless-stat__hint">{@render hint()}</div>
  {/if}
</div>
