<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessUptimeStatus = "up" | "degraded" | "down" | "none";

  export interface BlessUptimeItem {
    status: BlessUptimeStatus;
    label?: string;
  }

  export interface BlessUptimeBarProps extends BlessExpressionOptions {
    items: BlessUptimeItem[];
    locale?: string;
    labels?: Partial<{
      summary: (percent: string, periods: number) => string;
      up: string;
      degraded: string;
      down: string;
      none: string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessUptimeBar.css";

  let {
    expression,
    expressionMotion,
    items,
    locale,
    labels,
    class: className = "",
    ...rest
  }: BlessUptimeBarProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessUptimeBar");
  const text = $derived({
    summary: (p: string, n: number) => `${p} uptime over ${n} periods`,
    up: "Operational",
    degraded: "Degraded",
    down: "Down",
    none: "No data",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const ratio = $derived.by(() => {
    const known = items.filter((i) => i.status !== "none");
    return known.length ? known.filter((i) => i.status !== "down").length / known.length : null;
  });

  const summary = $derived(
    ratio === null
      ? text.none
      : text.summary(
          new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 }).format(
            ratio,
          ),
          items.length,
        ),
  );

  function tip(i: BlessUptimeItem) {
    return i.label ? `${i.label}: ${text[i.status]}` : text[i.status];
  }

  let tab = $state<number | null>(null);
  let focused = $state<number | null>(null);
  const current = $derived(Math.min(tab ?? items.length - 1, items.length - 1));

  // Gaps belong to the nearest period. Keep vertical scrolling available on touch.
  function inspect(e: PointerEvent) {
    const bar = e.currentTarget as HTMLElement;
    if (!items.length || (e.type === "pointermove" && !bar.hasPointerCapture(e.pointerId))) return;
    if (e.type === "pointerdown") {
      if (!e.isPrimary || e.button !== 0) return;
      e.preventDefault();
      bar.setPointerCapture(e.pointerId);
    }
    const rect = bar.getBoundingClientRect();
    const x =
      getComputedStyle(bar).direction === "rtl" ? rect.right - e.clientX : e.clientX - rect.left;
    const index = Math.floor((x / rect.width) * items.length);
    (bar.children[Math.max(0, Math.min(items.length - 1, index))] as HTMLElement)?.focus({
      preventScroll: true,
    });
  }

  function onKey(e: KeyboardEvent) {
    const last = items.length - 1;
    const map: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: last,
    };
    const k = logicalKey(e);
    const to = map[k];
    if (to === undefined) return;
    e.preventDefault();
    tab = Math.max(0, Math.min(last, to));
    ((e.currentTarget as HTMLElement).children[tab] as HTMLElement | undefined)?.focus();
  }
</script>

<div
  class={["bless-uptime", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={summary}
  onkeydown={onKey}
  onpointerdown={inspect}
  onpointermove={inspect}
  {...rest}
  {...expressionFrame()}
>
  {#each items as item, i (i)}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (one segment at a time takes focus, so that a keyboard can read each one) -->
    <span
      class={["bless-uptime__seg", `bless-uptime__seg--${item.status}`].join(" ")}
      role="img"
      aria-label={tip(item)}
      title={tip(item)}
      tabindex={i === current ? 0 : -1}
      onfocus={() => {
        tab = i;
        focused = i;
      }}
      onblur={() => {
        focused = null;
      }}
    ></span>
  {/each}
  {#if focused !== null && items[focused]}
    <span class="bless-uptime__tip" style:--p={(focused + 0.5) / items.length} aria-hidden="true">
      {tip(items[focused]!)}
    </span>
  {/if}
</div>
