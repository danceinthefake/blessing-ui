<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessNavMenuItem {
    label: string;
    href?: string;
    items?: { label: string; href: string; description?: string }[];
    active?: boolean;
  }

  export interface BlessNavigationMenuProps extends BlessExpressionOptions {
    items: BlessNavMenuItem[];
    label?: string;
    panel?: Snippet<[{ item: BlessNavMenuItem }]>;
    class?: string;
    onselect?: (item: { label: string; href: string }, e: MouseEvent) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { tick } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useFloating } from "../runes/useFloating.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessNavigationMenu.css";

  let {
    expression,
    expressionMotion,
    items,
    label = "Main",
    panel: panelSnippet,
    class: className = "",
    onselect,
    ...rest
  }: BlessNavigationMenuProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const id = $props.id();
  const link = useLink();
  let openIdx = $state<number | null>(null);
  let anchors: HTMLElement[] = $state([]);
  let panel = $state<HTMLElement | undefined>();
  let anchor = $state<HTMLElement | undefined>();
  let isOpen = $state(false);
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  let placement = $state<"bottom-start" | "top-start">("bottom-start");
  let room = $state(0);

  const floating = useFloating(
    () => anchor,
    () => panel,
    () => isOpen,
    () => ({ placement, offset: 6 }),
  );

  // The panel is fixed, so a long one must scroll inside the space beside its trigger. If the
  // browser cannot fit a wide panel, `measure()` chooses the side of the trigger to use.
  function measure() {
    if (!anchor || !panel) return;
    const r = anchor.getBoundingClientRect();
    // 14: the offset from the trigger and the padding from the edge of the viewport
    const below = innerHeight - r.bottom - 14;
    const above = r.top - 14;
    const up = panel.scrollHeight > below && above > below;
    placement = up ? "top-start" : "bottom-start";
    room = up ? above : below;
  }

  $effect(() => {
    if (!isOpen) return;
    addEventListener("resize", measure);
    addEventListener("scroll", measure, true);
    return () => {
      removeEventListener("resize", measure);
      removeEventListener("scroll", measure, true);
    };
  });

  function anchorAt(node: HTMLElement, i: number) {
    anchors[i] = node;
    return {
      update(ni: number) {
        anchors[ni] = node;
      },
    };
  }

  function openMenu(i: number) {
    clearTimeout(closeTimer);
    anchor = anchors[i];
    openIdx = i;
    isOpen = true;
    tick().then(() => {
      panel?.showPopover?.();
      measure();
    });
  }

  function hold() {
    clearTimeout(closeTimer);
  }

  function close(delay = 150) {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      openIdx = null;
      isOpen = false;
      if (panel?.matches(":popover-open")) panel?.hidePopover?.();
    }, delay);
  }

  function escape(e?: KeyboardEvent) {
    const i = openIdx;
    if (i !== null) e?.preventDefault();
    close(0);
    if (i !== null) anchors[i]?.focus();
  }

  function choose(sub: { label: string; href: string }, e: MouseEvent) {
    onselect?.(sub, e);
    if (openIdx !== null && panel?.contains(document.activeElement)) anchors[openIdx]?.focus();
    close(0);
  }

  function onFocusOut(e: FocusEvent) {
    const to = e.relatedTarget as Node | null;
    if (to && (panel?.contains(to) || anchors.some((a) => a?.contains(to)))) return;
    close(0);
  }

  function onKey(e: KeyboardEvent, i: number, item: BlessNavMenuItem) {
    if ((e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && item.items) {
      e.preventDefault();
      openMenu(i);
      tick().then(() => panel?.querySelector<HTMLElement>("a")?.focus());
    } else if (e.key === "Escape" && openIdx !== null) {
      e.preventDefault();
      close(0);
    } else if (logicalKey(e) === "ArrowRight") anchors[(i + 1) % anchors.length]?.focus();
    else if (logicalKey(e) === "ArrowLeft")
      anchors[(i - 1 + anchors.length) % anchors.length]?.focus();
  }

  $effect(() => {
    const o = isOpen;
    const el = panel;
    tick().then(() => {
      if (!el || typeof el.showPopover !== "function") return;
      if (o && !el.matches(":popover-open")) el.showPopover();
      else if (!o && el.matches(":popover-open")) el.hidePopover();
    });
  });
</script>

<nav
  class={["bless-navmenu", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...appearance}
>
  <ul role="list" class="bless-navmenu__list">
    {#each items as item, i (item.label)}
      {@const t = link(item.items ? undefined : item.href, undefined, "button")}
      <li
        class="bless-navmenu__item"
        onpointerenter={(e) => e.pointerType === "mouse" && (item.items ? openMenu(i) : close(0))}
        onpointerleave={(e) => e.pointerType === "mouse" && close()}
      >
        {#if typeof t.is === "string"}
          <svelte:element
            this={t.is}
            {...t.attrs}
            use:anchorAt={i}
            class={[
              "bless-navmenu__trigger",
              item.active ? "bless-navmenu__trigger--active" : "",
              openIdx === i ? "bless-navmenu__trigger--open" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-expanded={item.items ? openIdx === i : undefined}
            aria-controls={item.items ? `${id}-panel` : undefined}
            aria-current={item.active ? "page" : undefined}
            onclick={() => (item.items ? (openIdx === i ? close(0) : openMenu(i)) : undefined)}
            onkeydown={(e) => onKey(e, i, item)}
            onfocusout={(e) => isOpen && onFocusOut(e)}
          >
            {item.label}
            {#if item.items}<span class="bless-navmenu__chevron" aria-hidden="true"></span>{/if}
          </svelte:element>
        {:else}
          {@const Tag = t.is}
          <span use:anchorAt={i}>
            <Tag
              {...t.attrs}
              class={[
                "bless-navmenu__trigger",
                item.active ? "bless-navmenu__trigger--active" : "",
                openIdx === i ? "bless-navmenu__trigger--open" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-expanded={item.items ? openIdx === i : undefined}
              aria-controls={item.items ? `${id}-panel` : undefined}
              aria-current={item.active ? "page" : undefined}
              onclick={() => (item.items ? (openIdx === i ? close(0) : openMenu(i)) : undefined)}
              onkeydown={(e: KeyboardEvent) => onKey(e, i, item)}
              onfocusout={(e: FocusEvent) => isOpen && onFocusOut(e)}
            >
              {item.label}
              {#if item.items}<span class="bless-navmenu__chevron" aria-hidden="true"></span>{/if}
            </Tag>
          </span>
        {/if}
      </li>
    {/each}
  </ul>
  <div
    bind:this={panel}
    id={`${id}-panel`}
    popover="manual"
    class="bless-navmenu__panel"
    {...appearance}
    style={`${floating.styleText};overflow-y:auto${room ? `;max-block-size:${room}px` : ""}`}
    onpointerenter={hold}
    onpointerleave={(e) => e.pointerType === "mouse" && close()}
    onkeydown={(e) => e.key === "Escape" && escape(e)}
    onfocusout={onFocusOut}
  >
    {#if openIdx !== null && items[openIdx]?.items}
      {@const openItem = items[openIdx]!}
      {#if panelSnippet}
        {@render panelSnippet({ item: openItem })}
      {:else}
        <ul role="list" class="bless-navmenu__grid">
          {#each openItem.items ?? [] as sub (sub.href)}
            {@const lt = link(sub.href)}
            {#if typeof lt.is === "string"}
              <li>
                <svelte:element
                  this={lt.is}
                  {...lt.attrs}
                  class="bless-navmenu__link"
                  onclick={(e: MouseEvent) => choose(sub, e)}
                >
                  <span class="bless-navmenu__link-label">{sub.label}</span>
                  {#if sub.description}<span class="bless-navmenu__link-desc">
                      {sub.description}
                    </span>{/if}
                </svelte:element>
              </li>
            {:else}
              {@const LTag = lt.is}
              <li>
                <LTag
                  {...lt.attrs}
                  class="bless-navmenu__link"
                  onclick={(e: MouseEvent) => choose(sub, e)}
                >
                  <span class="bless-navmenu__link-label">{sub.label}</span>
                  {#if sub.description}<span class="bless-navmenu__link-desc">
                      {sub.description}
                    </span>{/if}
                </LTag>
              </li>
            {/if}
          {/each}
        </ul>
      {/if}
    {/if}
  </div>
</nav>
