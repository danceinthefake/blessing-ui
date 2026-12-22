<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPullToRefreshLabels {
    refreshing: string;
  }

  export interface BlessPullToRefreshIndicatorContext {
    ready: boolean;
    busy: boolean;
    pull: number;
  }

  export interface BlessPullToRefreshProps extends BlessExpressionOptions {
    /** px of pull that triggers a refresh */
    threshold?: number;
    /** max visual travel */
    max?: number;
    disabled?: boolean;
    /** scroll container to check; default = the wrapper itself, falling back to window */
    scrollTarget?: HTMLElement | null;
    labels?: Partial<BlessPullToRefreshLabels>;
    onrefresh?: (done: () => void) => void;
    indicator?: Snippet<[BlessPullToRefreshIndicatorContext]>;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { usePan } from "../runes/useGesture.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPullToRefresh.css";

  let {
    expression,
    expressionMotion,
    threshold = 64,
    max = 96,
    disabled = false,
    scrollTarget = null,
    labels,
    onrefresh,
    indicator,
    children,
    class: className = "",
    ...rest
  }: BlessPullToRefreshProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPullToRefresh");
  const text = $derived<BlessPullToRefreshLabels>({
    refreshing: "Refreshing",
    ...(pack() as Partial<BlessPullToRefreshLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();
  let pull = $state(0);
  let busy = $state(false);
  let armed = false;

  const ready = $derived(pull >= threshold);

  function atTop(): boolean {
    const t = scrollTarget ?? root;
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    return (t && t.scrollHeight > t.clientHeight ? t.scrollTop : scrollY) <= 0;
  }

  usePan(
    () => root,
    (e) => {
      if (disabled || busy) return;
      if (e.phase === "start") {
        armed = atTop();
      } else if (e.phase === "move") {
        if (!armed || e.dy <= 0) {
          pull = 0;
          return;
        }
        pull = Math.min(max, e.dy * 0.5); // dampen
        if (pull > 8) e.event.preventDefault();
      } else {
        if (armed && pull >= threshold) {
          busy = true;
          pull = threshold * 0.75;
          onrefresh?.(() => {
            busy = false;
            pull = 0;
          });
        } else {
          pull = 0;
        }
        armed = false;
      }
    },
  );
</script>

<div
  bind:this={root}
  class={["bless-ptr", busy ? "bless-ptr--busy" : "", className].filter(Boolean).join(" ")}
  style:--_p={`${pull}px`}
  {...rest}
  {...expressionFrame()}
>
  <div
    class={["bless-ptr__indicator", ready ? "bless-ptr__indicator--ready" : ""]
      .filter(Boolean)
      .join(" ")}
    role="status"
  >
    <!-- live regions read their text, not aria-label: say it as content -->
    <span class="bless-ptr__sr bless-sr">{busy ? text.refreshing : ""}</span>
    {#if indicator}
      {@render indicator({ ready, busy, pull })}
    {:else if busy}
      <BlessSpinner size="sm" label="" />
    {:else}
      <span class="bless-ptr__arrow" aria-hidden="true">↓</span>
    {/if}
  </div>
  <div class="bless-ptr__content">{@render children?.()}</div>
</div>
