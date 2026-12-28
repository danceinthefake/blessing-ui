<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessIncidentStatus = "investigating" | "identified" | "monitoring" | "resolved";

  export interface BlessIncidentUpdate {
    status: BlessIncidentStatus;
    /** as text, for example "16 Nov, 09:40 WIB" */
    time: string;
    text: string;
  }

  export type BlessIncidentTimelineLabels = Record<
    BlessIncidentStatus | "minor" | "major" | "critical",
    string
  > & {
    affected: string;
    impact: string;
  };

  export interface BlessIncidentTimelineProps extends BlessExpressionOptions {
    title: string;
    impact?: "minor" | "major" | "critical";
    /** the parts of the service that it affects */
    affected?: string[];
    /** newest first */
    updates: BlessIncidentUpdate[];
    labels?: Partial<BlessIncidentTimelineLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessIncidentTimeline.css";

  let {
    expression,
    expressionMotion,
    title,
    impact = "minor",
    affected = [],
    updates,
    labels,
    class: className = "",
    ...rest
  }: BlessIncidentTimelineProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessIncidentTimeline");
  const text = $derived<BlessIncidentTimelineLabels>({
    investigating: "Investigating",
    identified: "Identified",
    monitoring: "Monitoring",
    resolved: "Resolved",
    minor: "Minor",
    major: "Major",
    critical: "Critical",
    affected: "Affected",
    impact: "Impact",
    ...(pack() as Partial<BlessIncidentTimelineLabels>),
    ...labels,
  });

  const current = $derived(updates[0]?.status);
</script>

<article
  class={["bless-incident", `is-${impact}`, current === "resolved" ? "is-resolved" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-incident__head">
    <h3 class="bless-incident__title">{title}</h3>
    <p class="bless-incident__meta">
      <span class="bless-incident__impact">{text.impact}: {text[impact]}</span>
      {#if current}
        <span class="bless-incident__state">{text[current]}</span>
      {/if}
    </p>
    {#if affected.length}
      <p class="bless-incident__affected">{text.affected}: {affected.join(", ")}</p>
    {/if}
  </header>
  <ol class="bless-stagger bless-incident__updates">
    {#each updates as u, i (i)}
      <li class={`bless-incident__update is-${u.status}`}>
        <span class="bless-incident__dot" aria-hidden="true"></span>
        <div>
          <p class="bless-incident__line">
            <strong>{text[u.status]}</strong>
            <time class="bless-incident__time">{u.time}</time>
          </p>
          <p class="bless-incident__text">{u.text}</p>
        </div>
      </li>
    {/each}
  </ol>
</article>
