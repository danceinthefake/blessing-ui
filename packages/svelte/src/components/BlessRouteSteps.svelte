<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessTurn =
    | "start"
    | "straight"
    | "slight-left"
    | "left"
    | "sharp-left"
    | "slight-right"
    | "right"
    | "sharp-right"
    | "u-turn"
    | "roundabout"
    | "arrive";

  export interface BlessRouteStep {
    turn: BlessTurn;
    /** what to do, for example "Turn left onto Jalan Sabang" */
    text: string;
    /** the distance of this step, in meters */
    distance?: number;
    /** the time of this step, in seconds */
    duration?: number;
  }

  export interface BlessRouteStepsLabels {
    route: string;
    total: (distance: string, time: string) => string;
  }

  export interface BlessRouteStepsProps extends BlessExpressionOptions {
    steps: BlessRouteStep[];
    /** the step that the traveler is on now */
    current?: number;
    locale?: string;
    labels?: Partial<BlessRouteStepsLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessRouteSteps.css";

  // the angle of the arrow for each turn; straight up is 0
  const ANGLE: Partial<Record<BlessTurn, number>> = {
    straight: 0,
    "slight-left": -45,
    left: -90,
    "sharp-left": -135,
    "slight-right": 45,
    right: 90,
    "sharp-right": 135,
  };

  let {
    expression,
    expressionMotion,
    steps,
    current,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessRouteStepsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRouteSteps");
  const text = $derived<BlessRouteStepsLabels>({
    route: "Route",
    total: (d: string, t: string) => `${d} · ${t}`,
    ...(pack() as Partial<BlessRouteStepsLabels>),
    ...labels,
  });

  function dist(m?: number) {
    if (m == null) return "";
    const km = m >= 1000;
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: km ? "kilometer" : "meter",
      maximumFractionDigits: km ? 1 : 0,
    }).format(km ? m / 1000 : Math.round(m / 10) * 10);
  }

  function time(s?: number) {
    if (s == null) return "";
    const min = Math.max(1, Math.round(s / 60));
    const f = (v: number, unit: "hour" | "minute") =>
      new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "short" }).format(v);
    return min >= 60
      ? `${f(Math.floor(min / 60), "hour")} ${min % 60 ? f(min % 60, "minute") : ""}`.trim()
      : f(min, "minute");
  }

  const total = $derived(
    text.total(
      dist(steps.reduce((a, s) => a + (s.distance ?? 0), 0)),
      time(steps.reduce((a, s) => a + (s.duration ?? 0), 0)),
    ),
  );
</script>

<div class={["bless-route", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-route__total">{total}</div>
  <ol class="bless-stagger bless-route__list" aria-label={text.route}>
    {#each steps as s, i (i)}
      <li
        aria-current={current === i ? "step" : undefined}
        class={[current === i ? "is-now" : "", current != null && i < current ? "is-past" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <div class="bless-route__step">
          <svg viewBox="0 0 24 24" class="bless-route__icon" aria-hidden="true">
            {#if s.turn === "start"}
              <circle cx="12" cy="12" r="6" />
            {:else if s.turn === "arrive"}
              <path d="M12 22s-7-8-7-13a7 7 0 0 1 14 0c0 5-7 13-7 13z" />
            {:else if s.turn === "u-turn"}
              <path d="M8 21V9a4 4 0 0 1 8 0v6m-4-3 4 4 4-4" />
            {:else if s.turn === "roundabout"}
              <g>
                <circle cx="12" cy="10" r="4" />
                <path d="M12 22v-8m4-4h5m-3-3 3 3-3 3" />
              </g>
            {:else}
              <path d="M12 21V5m-6 6 6-6 6 6" transform={`rotate(${ANGLE[s.turn] ?? 0} 12 12)`} />
            {/if}
          </svg>
          <span class="bless-route__text">{s.text}</span>
          <span class="bless-route__dist">{dist(s.distance)}</span>
        </div>
      </li>
    {/each}
  </ol>
</div>
