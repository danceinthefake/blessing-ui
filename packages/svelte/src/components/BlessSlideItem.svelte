<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSlideItemProps extends BlessExpressionOptions {
    /** px of travel to trigger */
    threshold?: number;
    /** keep the actions revealed after release instead of firing */
    sticky?: boolean;
    disabled?: boolean;
    class?: string;
    onleft?: (reset: () => void) => void;
    onright?: (reset: () => void) => void;
    onslide?: (side: "left" | "right" | null) => void;
    left?: Snippet<[{ reset: () => void }]>;
    right?: Snippet<[{ reset: () => void }]>;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { usePan } from "../runes/useGesture.svelte";
  import "@blessing-ui/core/styles/components/BlessSlideItem.css";

  let {
    expression,
    expressionMotion,
    threshold = 80,
    sticky = false,
    disabled = false,
    class: className = "",
    onleft,
    onright,
    onslide,
    left,
    right,
    children,
    ...rest
  }: BlessSlideItemProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  let x = $state(0);
  let settled = $state<"left" | "right" | null>(null);
  let dragging = false;

  export function reset() {
    x = 0;
    settled = null;
    onslide?.(null);
  }

  const hasSide = (s: "left" | "right") => (s === "left" ? !!left : !!right);

  usePan(
    () => root,
    (e) => {
      if (disabled) return;
      if (e.phase === "start") dragging = true;
      else if (e.phase === "move") {
        if (!dragging || Math.abs(e.dy) > Math.abs(e.dx)) return;
        const base = settled === "left" ? -threshold : settled === "right" ? threshold : 0;
        let nx = base + e.dx;
        if (nx > 0 && !hasSide("left")) nx = 0;
        if (nx < 0 && !hasSide("right")) nx = 0;
        x = Math.max(-threshold * 1.5, Math.min(threshold * 1.5, nx));
        if (Math.abs(nx) > 8) e.event.preventDefault();
      } else {
        dragging = false;
        if (x >= threshold) {
          if (sticky) {
            x = threshold;
            settled = "right";
            onslide?.("right");
          } else {
            onleft?.(reset);
            if (!sticky) x = threshold;
          }
        } else if (x <= -threshold) {
          if (sticky) {
            x = -threshold;
            settled = "left";
            onslide?.("left");
          } else {
            onright?.(reset);
            if (!sticky) x = -threshold;
          }
        } else reset();
      }
    },
  );

  function onFocusIn(side: "left" | "right") {
    x = side === "left" ? threshold : -threshold;
  }

  function onFocusOut(e: FocusEvent) {
    if (!root?.contains(e.relatedTarget as Node) && !settled) x = 0;
  }
</script>

<div
  bind:this={root}
  class={["bless-slide", disabled ? "bless-slide--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  style:--_x="{x}px"
  onfocusout={onFocusOut}
  {...rest}
  {...expressionFrame()}
>
  {#if left}
    <div
      class={["bless-slide__side", "bless-slide__side--left", x > 0 ? "bless-slide__side--on" : ""]
        .filter(Boolean)
        .join(" ")}
      onfocusin={() => onFocusIn("left")}
    >
      {@render left({ reset })}
    </div>
  {/if}
  {#if right}
    <div
      class={["bless-slide__side", "bless-slide__side--right", x < 0 ? "bless-slide__side--on" : ""]
        .filter(Boolean)
        .join(" ")}
      onfocusin={() => onFocusIn("right")}
    >
      {@render right({ reset })}
    </div>
  {/if}
  <div class="bless-slide__content">{@render children?.()}</div>
</div>
