<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessTooltipProps extends BlessExpressionOptions {
    text?: string;
    placement?: Placement;
    delay?: number;
    class?: string;
    content?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { tick } from "svelte";
  import { adoptCss } from "@blessing-ui/core/utils/adoptCss";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { useFloating } from "../runes/useFloating.svelte";
  import "@blessing-ui/core/styles/components/BlessTooltip.css";

  let {
    expression,
    expressionMotion,
    text,
    placement = "top",
    delay = 400,
    class: className = "",
    content,
    children,
    ...rest
  }: BlessTooltipProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const tipId = $props.id();
  let open = $state(false);
  let anchorEl = $state<HTMLElement | undefined>();
  let tipEl = $state<HTMLElement | undefined>();
  let timer: ReturnType<typeof setTimeout> | undefined;

  const floating = useFloating(
    () => anchorEl,
    () => tipEl,
    () => open,
    () => ({ placement, offset: 8, arrow: 5 }),
  );

  const panelStyle = $derived(floating.styleText);

  function show(ms = delay) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      open = true;
    }, ms);
  }

  function hide() {
    clearTimeout(timer);
    open = false;
  }

  function keep() {
    clearTimeout(timer);
  }

  function hideSoon() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      open = false;
    }, 150);
  }

  function onEsc(e: KeyboardEvent) {
    if (e.key === "Escape" && open) hide();
  }

  $effect(() => {
    if (typeof document === "undefined") return;
    const t = anchorEl?.firstElementChild;
    const had = t?.getAttribute("aria-describedby");
    if (t && !had?.split(" ").includes(tipId))
      t.setAttribute("aria-describedby", had ? `${had} ${tipId}` : tipId);
  });

  $effect(() => {
    if (open) document.addEventListener("keydown", onEsc);
    else document.removeEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  });

  $effect(() => {
    const o = open;
    const el = tipEl;
    if (!el || typeof el.showPopover !== "function") return;
    tick().then(() => {
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
    });
  });

  $effect(() => {
    adoptCss(
      "bless-tooltip-flip",
      `@container anchored(fallback: flip-block) or anchored(fallback: flip-block flip-inline) or anchored(fallback: flip-inline flip-block) {
  .bless-tooltip--top .bless-tooltip__arrow {
    bottom: auto;
    top: -6px;
  }
  .bless-tooltip--bottom .bless-tooltip__arrow {
    top: auto;
    bottom: -6px;
  }
}
@container anchored(fallback: flip-inline) or anchored(fallback: flip-block flip-inline) or anchored(fallback: flip-inline flip-block) {
  .bless-tooltip--left .bless-tooltip__arrow {
    right: auto;
    left: -6px;
  }
  .bless-tooltip--right .bless-tooltip__arrow {
    left: auto;
    right: -6px;
  }
}
`,
    );
    return () => clearTimeout(timer);
  });

  const dur = $derived(reducedMotion() ? 0 : undefined);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (it receives the hover and focus events of the trigger inside it) -->
<span
  bind:this={anchorEl}
  class="bless-tooltip__anchor"
  onmouseenter={() => show()}
  onmouseleave={hideSoon}
  onfocusin={() => show(0)}
  onfocusout={hide}
  onkeydown={(e) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      hide();
    }
  }}
>
  {@render children?.()}
</span><span
  bind:this={tipEl}
  id={tipId}
  popover="manual"
  role="tooltip"
  class={["bless-tooltip", `bless-tooltip--${floating.side}`, className].filter(Boolean).join(" ")}
  style={`${panelStyle}${dur === 0 ? ";animation-duration:0ms" : ""}`}
  onmouseenter={keep}
  onmouseleave={hideSoon}
  {...rest}
  {...appearance}
>
  {#if content}
    {@render content()}
  {:else}
    {text}
  {/if}
  <span class="bless-tooltip__arrow" aria-hidden="true"></span>
</span>
