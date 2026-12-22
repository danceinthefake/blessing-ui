<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessServicePart {
    name: string;
    status: BlessServiceState;
    description?: string;
  }

  export type BlessServiceState = "operational" | "maintenance" | "degraded" | "partial" | "major";

  const ORDER: BlessServiceState[] = ["operational", "maintenance", "degraded", "partial", "major"];

  export const worstState = (states: BlessServiceState[]): BlessServiceState =>
    states.reduce<BlessServiceState>(
      (w, s) => (ORDER.indexOf(s) > ORDER.indexOf(w) ? s : w),
      "operational",
    );

  export interface BlessSystemStatusProps extends BlessExpressionOptions {
    parts: BlessServicePart[];
    updated?: string;
    labels?: Partial<
      Record<BlessServiceState, string> & {
        title: string;
        all: string;
        summary: (state: string) => string;
        updated: (when: string) => string;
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
  import "@blessing-ui/core/styles/components/BlessSystemStatus.css";

  let {
    expression,
    expressionMotion,
    parts,
    updated,
    labels,
    class: className = "",
    ...rest
  }: BlessSystemStatusProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSystemStatus");
  const text = $derived({
    title: "System status",
    operational: "Working",
    maintenance: "Maintenance",
    degraded: "Slow",
    partial: "Partial outage",
    major: "Major outage",
    all: "All systems are working",
    summary: (s: string) => `Some systems have a problem: ${s.toLowerCase()}`,
    updated: (w: string) => `Checked ${w}`,
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const ICONS: Record<BlessServiceState, string> = {
    operational: "M3 8.5 6.5 12 13 4.5",
    maintenance: "M5 3v4h6V3M8 7v6",
    degraded: "M3 8h10",
    partial: "M8 3v6M8 12.5v.5",
    major: "M4 4l8 8M12 4l-8 8",
  };

  const overall = $derived(worstState(parts.map((p) => p.status)));
  const headline = $derived(
    overall === "operational"
      ? text.all
      : overall === "maintenance"
        ? text.maintenance
        : text.summary(String(text[overall as keyof typeof text])),
  );
</script>

<section
  class={["bless-status", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class={["bless-status__overall", `is-${overall}`].join(" ")} role="status">
    <span class="bless-status__icon" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16"><path d={ICONS[overall]} /></svg>
    </span>
    {headline}
  </p>
  <ul class="bless-stagger bless-status__parts">
    {#each parts as p (p.name)}
      <li class={["bless-status__part", `is-${p.status}`].join(" ")}>
        <span class="bless-status__name">
          {p.name}
          {#if p.description}
            <span class="bless-status__desc">{p.description}</span>
          {/if}
        </span>
        <span class="bless-status__state">
          <span class="bless-status__icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14"><path d={ICONS[p.status]} /></svg>
          </span>
          {text[p.status]}
        </span>
      </li>
    {/each}
  </ul>
  {#if updated}
    <p class="bless-status__updated">{text.updated(updated)}</p>
  {/if}
</section>
