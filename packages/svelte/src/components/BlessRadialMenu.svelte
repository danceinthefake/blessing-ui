<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessRadialItem {
    id: string | number;
    label: string;
    /** a character or emoji for the button; `item` snippet replaces it */
    icon?: string;
    disabled?: boolean;
  }

  export interface BlessRadialMenuItemContext<T extends BlessRadialItem = BlessRadialItem> {
    item: T;
    index: number;
  }

  export interface BlessRadialMenuProps<
    T extends BlessRadialItem = BlessRadialItem,
  > extends BlessExpressionOptions {
    items: T[];
    open?: boolean;
    /** distance from the centre to the buttons, in px */
    radius?: number;
    /** how long a touch has to stay down to open it, in ms */
    holdMs?: number;
    disabled?: boolean;
    label?: string;
    onselect?: (item: T) => void;
    item?: Snippet<[BlessRadialMenuItemContext<T>]>;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends BlessRadialItem = BlessRadialItem">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { keepInside, polar, sectorAt } from "@blessing-ui/core/utils/radial";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import "@blessing-ui/core/styles/components/BlessRadialMenu.css";

  let {
    expression,
    expressionMotion,
    items,
    open = $bindable(false),
    radius = 84,
    holdMs = 450,
    disabled = false,
    label = "Actions",
    onselect,
    item: itemSnippet,
    children,
    class: className = "",
    ...rest
  }: BlessRadialMenuProps<T> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const id = $props.id();
  let area = $state<HTMLElement | undefined>();
  let panel = $state<HTMLElement | undefined>();
  let centre = $state({ x: 0, y: 0 });
  let active = $state<number | null>(null);

  /** the opening touch is still down: sliding to a button and letting go picks it */
  let held = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let down: { x: number; y: number } | null = null;

  const BTN = 44;
  const half = $derived(radius + BTN / 2);
  const spots = $derived(items.map((_, i) => polar(i, items.length, radius)));
  const enabled = $derived(items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0));

  function openAt(x: number, y: number, fromHold = false) {
    if (disabled || !items.length) return;
    const width = typeof window !== "undefined" ? window.innerWidth : 0;
    const height = typeof window !== "undefined" ? window.innerHeight : 0;
    centre = keepInside(x, y, half, width, height);
    active = null;
    held = fromHold;
    open = true;
  }

  function close(refocus = true) {
    held = false;
    if (!open) return;
    open = false;
    if (refocus) {
      (area?.querySelector<HTMLElement>("[tabindex],button,a,input") ?? area)?.focus?.();
    }
  }

  function pick(i: number) {
    const it = items[i];
    if (!it || it.disabled) return;
    onselect?.(it);
    close();
  }

  // --- opening: right-click, a long touch, or the keyboard's menu key ---
  function onContext(e: MouseEvent) {
    if (disabled) return;
    e.preventDefault();
    clearTimeout(timer);
    if (!open) openAt(e.clientX, e.clientY);
  }

  function onDown(e: PointerEvent) {
    if (disabled || e.pointerType === "mouse") return;
    down = { x: e.clientX, y: e.clientY };
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (down) openAt(down.x, down.y, true);
    }, holdMs);
  }

  function onMoveArea(e: PointerEvent) {
    if (down && !open && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) {
      clearTimeout(timer);
      down = null;
    }
  }

  function onUpArea() {
    clearTimeout(timer);
    down = null;
  }

  function onKeyArea(e: KeyboardEvent) {
    if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
      e.preventDefault();
      const r = (e.target as HTMLElement).getBoundingClientRect();
      openAt(r.left + r.width / 2, r.top + r.height / 2);
    }
  }

  // --- while open: aim by angle (touch hold), arrows, Enter, Escape ---
  function aim(e: PointerEvent) {
    if (!open) return;
    const s = sectorAt(e.clientX - centre.x, e.clientY - centre.y, items.length);
    if (held) active = s !== null && !items[s]?.disabled ? s : null;
  }

  function release() {
    if (!open || !held) return;
    held = false;
    down = null;
    if (active !== null) pick(active);
  }

  function go(i: number) {
    active = i;
    tick().then(() => panel?.querySelectorAll<HTMLElement>('[role="menuitem"]')[i]?.focus());
  }

  function onKey(e: KeyboardEvent) {
    const k = logicalKey(e);
    const list = enabled;
    if (!list.length) return;
    const at = active === null ? -1 : list.indexOf(active);
    if (k === "ArrowRight" || k === "ArrowDown") {
      e.preventDefault();
      go(list[(at + 1) % list.length]!);
    } else if (k === "ArrowLeft" || k === "ArrowUp") {
      e.preventDefault();
      go(list[(at - 1 + list.length) % list.length]!);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(list[0]!);
    } else if (e.key === "End") {
      e.preventDefault();
      go(list.at(-1)!);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      close(false);
    }
  }

  function outside(e: PointerEvent) {
    if (!panel?.contains(e.target as Node) && !held) close(false);
  }

  $effect(() => {
    const isOpen = open;
    const el = panel;
    if (!el || typeof el.showPopover !== "function") return;
    let cancelled = false;
    if (isOpen) {
      tick().then(() => {
        if (cancelled) return;
        if (!el.matches(":popover-open")) el.showPopover();
        if (!held) go(enabled[0] ?? 0);
      });
      window.addEventListener("pointermove", aim);
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
      window.addEventListener("pointerdown", outside, true);
      return () => {
        cancelled = true;
        window.removeEventListener("pointermove", aim);
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        window.removeEventListener("pointerdown", outside, true);
        if (el.matches(":popover-open")) el.hidePopover();
      };
    } else {
      if (el.matches(":popover-open")) el.hidePopover();
    }
  });

  $effect(() => () => {
    clearTimeout(timer);
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  bind:this={area}
  class={["bless-radial__area", className].filter(Boolean).join(" ")}
  oncontextmenu={onContext}
  onpointerdown={onDown}
  onpointermove={onMoveArea}
  onpointerup={onUpArea}
  onpointercancel={onUpArea}
  onkeydown={onKeyArea}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
<!-- svelte-ignore a11y_interactive_supports_focus -->
<div
  {id}
  bind:this={panel}
  popover="manual"
  class="bless-radial"
  role="menu"
  aria-label={label}
  style:left={`${centre.x - half}px`}
  style:top={`${centre.y - half}px`}
  style:width={`${half * 2}px`}
  style:height={`${half * 2}px`}
  onkeydown={onKey}
  oncontextmenu={(e) => e.preventDefault()}
>
  <span class="bless-radial__core" aria-hidden="true">
    {active !== null ? (items[active]?.label ?? "") : ""}
  </span>
  {#each items as it, i (it.id)}
    <button
      type="button"
      role="menuitem"
      class={["bless-radial__item", active === i ? "bless-radial__item--on" : ""]
        .filter(Boolean)
        .join(" ")}
      style:left={`calc(50% + ${spots[i]!.x}px)`}
      style:top={`calc(50% + ${spots[i]!.y}px)`}
      aria-label={it.label}
      aria-disabled={it.disabled || undefined}
      tabindex={active === i ? 0 : -1}
      onclick={() => pick(i)}
      onpointerenter={() => {
        if (!it.disabled && !held) active = i;
      }}
    >
      {#if itemSnippet}
        {@render itemSnippet({ item: it, index: i })}
      {:else}
        {it.icon ?? it.label.slice(0, 1)}
      {/if}
    </button>
  {/each}
</div>
