<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export type { Placement };

  export type BlessPopoverTriggerMode = "click" | "hover" | "manual";

  export interface BlessPopoverProps extends BlessExpressionOptions {
    open?: boolean;
    placement?: Placement;
    offset?: number;
    /** trigger interaction mode, or the trigger snippet when using default click / `triggerMode` */
    trigger?: BlessPopoverTriggerMode | Snippet<[{ open: boolean }]>;
    /** trigger interaction mode when `trigger` is passed as a snippet */
    triggerMode?: BlessPopoverTriggerMode;
    /** trigger element snippet (use with `trigger="hover"` etc.) */
    anchor?: Snippet<[{ open: boolean }]>;
    openDelay?: number;
    closeDelay?: number;
    /** no light dismiss: only Esc or your own control closes it */
    modal?: boolean;
    title?: string;
    /** the accent edge slides along to point at the trigger */
    arrow?: boolean;
    class?: string;
    style?: string;
    onchange?: (open: boolean) => void;
    children?: Snippet<[{ close: () => void }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { tick } from "svelte";
  import { adoptCss } from "@blessing-ui/core/utils/adoptCss";
  import { useFloating } from "../runes/useFloating.svelte";
  import "@blessing-ui/core/styles/components/BlessPopover.css";

  let {
    expression,
    expressionMotion,
    open = $bindable(false),
    placement = "bottom",
    offset,
    trigger,
    triggerMode,
    anchor: anchorSnippet,
    openDelay = 300,
    closeDelay = 200,
    modal = false,
    title,
    arrow = false,
    class: className = "",
    style: userStyle,
    onchange,
    children,
    ...rest
  }: BlessPopoverProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const id = $props.id();
  let anchorEl = $state<HTMLElement | undefined>();
  let panelEl = $state<HTMLElement | undefined>();

  const mode = $derived<BlessPopoverTriggerMode>(
    triggerMode ?? (typeof trigger === "string" ? trigger : "click"),
  );
  const triggerSnippet = $derived<Snippet<[{ open: boolean }]> | undefined>(
    typeof trigger === "function" ? trigger : anchorSnippet,
  );

  const floating = useFloating(
    () => anchorEl,
    () => panelEl,
    () => open,
    () => ({
      placement,
      offset: arrow ? Math.max(offset ?? 8, 10) : offset,
      arrow: arrow ? 6 : 0,
      facing: true,
    }),
  );

  const panelStyle = $derived(
    userStyle ? `${floating.styleText};${userStyle}` : floating.styleText,
  );

  let timer: ReturnType<typeof setTimeout> | undefined;

  function setOpen(next: boolean) {
    if (open === next) return;
    open = next;
    onchange?.(next);
  }

  function later(v: boolean, ms: number) {
    clearTimeout(timer);
    timer = setTimeout(() => setOpen(v), ms);
  }

  function onMouseenter() {
    if (mode === "hover") later(true, openDelay);
  }

  function onMouseleave() {
    if (mode === "hover") later(false, closeDelay);
  }

  function onFocusin() {
    if (mode === "hover") later(true, 0);
  }

  function onFocusout(event: FocusEvent) {
    if (mode === "hover") return later(false, closeDelay);
    const next = event.relatedTarget as Node | null;
    if (mode !== "click" || modal || !next) return;
    if (!anchorEl?.contains(next) && !panelEl?.contains(next)) setOpen(false);
  }

  function onAnchorClick() {
    if (mode === "click") setOpen(!open);
  }

  function onToggle(e: Event) {
    const opening = (e as ToggleEvent).newState === "open";
    // closing with focus inside would drop it to <body>: hand it back to the trigger
    if (!opening && panelEl?.contains(document.activeElement)) {
      (anchorEl?.firstElementChild as HTMLElement | null)?.focus?.();
    }
    setOpen(opening);
  }

  function onPanelKeydown(e: KeyboardEvent) {
    if (modal && e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  }

  $effect(() => {
    const o = open;
    const el = panelEl;
    if (!el || typeof el.showPopover !== "function") return;
    tick().then(() => {
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
    });
  });

  // A click-trigger is the consumer's element (snippet): tell it what it opens and whether it's open.
  $effect(() => {
    const o = open;
    const m = mode;
    const el = anchorEl;
    tick().then(() => {
      const t = el?.firstElementChild as HTMLElement | null | undefined;
      if (m !== "click" || !t?.matches("button, a[href], [role=button]")) return;
      t.setAttribute("aria-haspopup", "dialog");
      t.setAttribute("aria-controls", id);
      t.setAttribute("aria-expanded", String(o));
    });
  });

  // CSS anchor positioning flipped the panel: the accent edge goes to the other edge. Added at run time,
  // because the CSS minifier of Vite 8 cannot parse `@container anchored(...)` yet.
  $effect(() => {
    adoptCss(
      "bless-popover-flip",
      `@container anchored(fallback: flip-block) or anchored(fallback: flip-block flip-inline) or anchored(fallback: flip-inline flip-block) {
  .bless-popover--bottom::before {
    top: auto;
    bottom: -1px;
  }
  .bless-popover--top::before {
    bottom: auto;
    top: -1px;
  }
}
@container anchored(fallback: flip-inline) or anchored(fallback: flip-block flip-inline) or anchored(fallback: flip-inline flip-block) {
  .bless-popover--right::before {
    left: auto;
    right: -1px;
  }
  .bless-popover--left::before {
    right: auto;
    left: -1px;
  }
}
`,
    );
    return () => clearTimeout(timer);
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<span
  bind:this={anchorEl}
  class="bless-popover__anchor"
  onmouseenter={onMouseenter}
  onmouseleave={onMouseleave}
  onfocusin={onFocusin}
  onfocusout={onFocusout}
  onclick={onAnchorClick}
>
  {@render triggerSnippet?.({ open })}
</span>
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  bind:this={panelEl}
  {id}
  popover={modal ? "manual" : "auto"}
  class={[
    "bless-popover",
    `bless-popover--${floating.side}`,
    arrow ? "bless-popover--arrow" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={panelStyle}
  role="dialog"
  aria-label={title}
  {...rest}
  {...appearance}
  onmouseenter={onMouseenter}
  onmouseleave={onMouseleave}
  onfocusin={onFocusin}
  onfocusout={onFocusout}
  ontoggle={onToggle}
  onkeydown={onPanelKeydown}
>
  {#if title}
    <strong class="bless-popover__title">{title}</strong>
  {/if}
  {@render children?.({ close: () => setOpen(false) })}
</div>
