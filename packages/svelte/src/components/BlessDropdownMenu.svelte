<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessMenuItem } from "./menu";
  import type { Placement } from "../runes/useFloating.svelte";

  export type { BlessMenuItem };

  export interface BlessDropdownMenuProps extends BlessExpressionOptions {
    items: BlessMenuItem[];
    placement?: Placement;
    checked?: Record<string, boolean>;
    radios?: Record<string, string>;
    /** context-menu mode: open at pointer on right click */
    context?: boolean;
    /** anchor renders as block (wraps an area rather than a button) */
    block?: boolean;
    open?: boolean;
    class?: string;
    style?: string;
    onselect?: (item: BlessMenuItem) => void;
    trigger?: Snippet<[{ open: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { getContext, onMount, tick } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useFloating } from "../runes/useFloating.svelte";
  import BlessMenuList from "./BlessMenuList.svelte";
  import { menubarKey, type MenubarContext } from "./menu";
  import "@blessing-ui/core/styles/components/BlessDropdownMenu.css";

  let {
    expression,
    expressionMotion,
    items,
    placement = "bottom-start",
    checked = $bindable<Record<string, boolean>>({}),
    radios = $bindable<Record<string, string>>({}),
    context = false,
    block = false,
    open = $bindable(false),
    class: className = "",
    style: userStyle,
    onselect,
    trigger,
    ...rest
  }: BlessDropdownMenuProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const id = $props.id();
  let anchor = $state<HTMLElement | undefined>();
  let panel = $state<HTMLElement | undefined>();
  let virtual = $state<{ x: number; y: number } | null>(null);

  let bar: MenubarContext | undefined;
  try {
    bar = getContext(menubarKey);
  } catch {
    bar = undefined;
  }

  const anchorEl = $derived<HTMLElement | null | undefined>(
    virtual
      ? ({
          getBoundingClientRect: () => new DOMRect(virtual!.x, virtual!.y, 0, 0),
        } as HTMLElement)
      : anchor,
  );

  const floating = useFloating(
    () => anchorEl,
    () => panel,
    () => open,
    () => ({ placement, offset: 4 }),
  );

  const panelStyle = $derived(
    userStyle ? `${floating.styleText};${userStyle}` : floating.styleText,
  );

  let initialFocus: "first" | "last" = "first";

  function focusMenu(which: "first" | "last") {
    const root = panel?.querySelector<HTMLElement>(":scope > .bless-menu");
    const items = [
      ...(root?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ??
        []),
    ].filter((el) => el.closest(".bless-menu") === root);
    (which === "last" ? items.at(-1) : items[0])?.focus();
  }

  function sync(o: boolean) {
    const el = panel;
    if (!el || typeof el.showPopover !== "function") return;
    if (o && !el.matches(":popover-open")) el.showPopover();
    else if (!o && el.matches(":popover-open")) el.hidePopover();
  }

  $effect(() => {
    const o = open;
    tick().then(() => {
      sync(o);
      if (o) {
        focusMenu(initialFocus);
        initialFocus = "first";
        if (bar) bar.active.value = id;
      } else {
        virtual = null;
        if (bar && bar.active.value === id) bar.active.value = null;
      }
    });
  });

  function onTrigger(e: MouseEvent) {
    if (context) return;
    open = !open;
  }

  function onContext(e: MouseEvent) {
    if (!context) return;
    e.preventDefault();
    const r = (e.target as HTMLElement).getBoundingClientRect?.();
    virtual =
      e.clientX || e.clientY || !r ? { x: e.clientX, y: e.clientY } : { x: r.left, y: r.bottom };
    open = false;
    const show = () => {
      clearTimeout(t);
      removeEventListener("pointerup", show);
      open = true;
    };
    addEventListener("pointerup", show, { once: true });
    const t = setTimeout(show, 150);
  }

  function onTriggerKey(e: KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const edge = e.key === "ArrowUp" ? "last" : "first";
      if (open) return focusMenu(edge);
      initialFocus = edge;
      open = true;
    }
    if (bar && (logicalKey(e) === "ArrowLeft" || logicalKey(e) === "ArrowRight"))
      bar.focusNext(id, logicalKey(e) === "ArrowRight" ? 1 : -1);
  }

  function onListKey(e: KeyboardEvent) {
    if (e.key === "Tab" && e.shiftKey && !context) {
      e.preventDefault();
      close();
      return;
    }
    if (
      bar &&
      (logicalKey(e) === "ArrowLeft" || logicalKey(e) === "ArrowRight") &&
      !(e.target as HTMLElement).closest(".bless-menu--sub") &&
      !(e.target as HTMLElement).dataset.sub
    ) {
      e.preventDefault();
      bar.focusNext(id, logicalKey(e) === "ArrowRight" ? 1 : -1);
    }
  }

  function onSelect(item: BlessMenuItem) {
    if (item.type === "checkbox") checked = { ...checked, [item.value]: !checked?.[item.value] };
    else if (item.type === "radio") radios = { ...radios, [item.group]: item.value };
    onselect?.(item);
  }

  function onFocusOut(e: FocusEvent) {
    const to = e.relatedTarget as Node | null;
    if (!to || panel?.contains(to) || anchor?.contains(to)) return;
    open = false;
  }

  function close() {
    open = false;
    (anchor?.firstElementChild as HTMLElement | null)?.focus?.();
  }

  function wireTrigger() {
    const t = anchor?.firstElementChild as HTMLElement | null | undefined;
    if (!t?.matches("button, a[href], [role=button], input[type=button]")) return;
    t.setAttribute("aria-haspopup", "menu");
    t.setAttribute("aria-controls", id);
    t.setAttribute("aria-expanded", String(open));
  }

  onMount(() => {
    wireTrigger();
    bar?.register(
      id,
      () => (open = true),
      () => (open = false),
    );
    return () => bar?.unregister(id);
  });

  $effect(() => {
    open;
    tick().then(wireTrigger);
  });
</script>

<span
  {...rest}
  {...appearance}
  bind:this={anchor}
  class={["bless-dropdown__anchor", block ? "bless-dropdown__anchor--block" : "", className]
    .filter(Boolean)
    .join(" ")}
  onclick={onTrigger}
  oncontextmenu={onContext}
  onkeydown={onTriggerKey}
  onmouseenter={() => bar?.active.value && bar.active.value !== id && (open = true)}
>
  {@render trigger?.({ open })}
</span>
<div
  bind:this={panel}
  {id}
  popover="auto"
  class="bless-dropdown"
  {...appearance}
  style={panelStyle}
  ontoggle={(e) => (open = (e as ToggleEvent).newState === "open")}
  onkeydown={onListKey}
  onfocusout={onFocusOut}
>
  <BlessMenuList {items} {checked} {radios} onselect={onSelect} onclose={close} />
</div>
