<script module lang="ts">
  import type { BlessMenuItem } from "./menu";

  export interface BlessMenuListProps {
    items: BlessMenuItem[];
    checked?: Record<string, boolean>;
    radios?: Record<string, string>;
    class?: string;
    onselect?: (item: BlessMenuItem) => void;
    onclose?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessKbd from "./BlessKbd.svelte";
  import BlessMenuList from "./BlessMenuList.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessMenuList.css";

  let {
    items,
    checked,
    radios,
    class: className = "",
    onselect,
    onclose,
    ...rest
  }: BlessMenuListProps = $props();

  const link = useLink();
  let root = $state<HTMLElement | undefined>();
  let subOpen = $state<number | null>(null);
  let typeahead = "";
  let typeTimer: ReturnType<typeof setTimeout> | undefined;
  // Keyboard focus can scroll. Ignore the mouseenter that scroll fires under a still pointer.
  let keys = false;

  const focusables = () =>
    Array.from(
      root?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ?? [],
    );

  export function focusFirst() {
    tick().then(() => focusables()[0]?.focus({ preventScroll: true }));
  }

  export function focusLast() {
    tick().then(() => focusables().at(-1)?.focus({ preventScroll: true }));
  }

  function onItemEnter(e: MouseEvent) {
    if (keys) return;
    subOpen = null;
    (e.currentTarget as HTMLElement).focus({ preventScroll: true });
  }

  function onPointerMove(e: MouseEvent) {
    keys = false;
    const item = (e.target as HTMLElement | null)?.closest<HTMLElement>('[role^="menuitem"]');
    if (!item || item.closest('[role="menu"]') !== root || document.activeElement === item) return;
    if (item.dataset.sub == null) subOpen = null;
    item.focus({ preventScroll: true });
  }

  function activate(item: BlessMenuItem) {
    if ("disabled" in item && item.disabled) return;
    if (item.type === "sub" || item.type === "separator" || item.type === "label") return;
    onselect?.(item);
    if (item.type !== "checkbox" && item.type !== "radio") onclose?.();
  }

  function onKey(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest('[role="menu"]') !== root) return;
    keys = true;
    const list = focusables();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      list[(n + list.length) % list.length]?.focus({ preventScroll: true });
    };
    switch (logicalKey(e)) {
      case "ArrowDown":
        return go(i + 1);
      case "ArrowUp":
        return go(i - 1);
      case "Home":
        return go(0);
      case "End":
        return go(list.length - 1);
      case "Escape":
        e.preventDefault();
        return onclose?.();
      case "ArrowRight": {
        const sub = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>("[data-sub]");
        const idx = Number(sub?.dataset.sub);
        if (sub && !Number.isNaN(idx)) {
          e.preventDefault();
          subOpen = idx;
        }
        return;
      }
      case "ArrowLeft":
        if (subOpen !== null) {
          e.preventDefault();
          subOpen = null;
        }
        return;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          typeahead += e.key.toLowerCase();
          clearTimeout(typeTimer);
          typeTimer = setTimeout(() => (typeahead = ""), 500);
          const hit = list.find((el) => el.textContent?.trim().toLowerCase().startsWith(typeahead));
          hit?.focus({ preventScroll: true });
        }
    }
  }

  $effect(() => {
    if (subOpen !== null) {
      tick().then(() => focusFirst());
    }
  });

  function itemHref(item: BlessMenuItem) {
    return "href" in item ? item.href : undefined;
  }
</script>

<div bind:this={root} class={["bless-menu", className].filter(Boolean).join(" ")} role="menu" tabindex="-1" onkeydown={onKey} onmousemove={onPointerMove} {...rest}>
  {#each items as item, i (i)}
    {#if item.type === "separator"}
      <div class="bless-menu__sep" role="separator"></div>
    {:else if item.type === "label"}
      <div class="bless-menu__label">{item.label}</div>
    {:else if item.type === "sub"}
      <!-- svelte-ignore a11y_click_events_have_key_events (the menu handles the keys of the focused item; the click is for the pointer) -->
      <div
        class="bless-menu__item bless-menu__item--sub"
        role="menuitem"
        tabindex="-1"
        data-sub={i}
        aria-haspopup="menu"
        aria-expanded={subOpen === i}
        aria-disabled={item.disabled || undefined}
        onmouseenter={() => !keys && !item.disabled && (subOpen = i)}
        onclick={() => !item.disabled && (subOpen = subOpen === i ? null : i)}
      >
        <span class="bless-menu__text">{item.label}</span>
        <span class="bless-menu__chevron" aria-hidden="true"><BlessIcon name="chevron-right" size="xs" /></span>
        {#if subOpen === i}
          <BlessMenuList
            items={item.items}
            {checked}
            {radios}
            class="bless-menu--sub"
            onselect={(ev) => onselect?.(ev)}
            onclose={() => {
              subOpen = null;
              onclose?.();
            }}
          />
        {/if}
      </div>
    {:else}
      {@const t = link(itemHref(item), undefined, "div")}
      {@const role =
        item.type === "checkbox"
          ? "menuitemcheckbox"
          : item.type === "radio"
            ? "menuitemradio"
            : "menuitem"}
      {#if typeof t.is === "string"}
        <svelte:element
          this={t.is}
          {...t.attrs}
          class={[
            "bless-menu__item",
            "danger" in item && item.danger ? "bless-menu__item--danger" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {role}
          tabindex="-1"
          aria-checked={item.type === "checkbox"
            ? !!checked?.[item.value]
            : item.type === "radio"
              ? radios?.[item.group] === item.value
              : undefined}
          aria-disabled={item.disabled || undefined}
          onclick={() => activate(item)}
          onkeydown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              activate(item);
            }
          }}
          onmouseenter={onItemEnter}
        >
          <span class="bless-menu__mark" aria-hidden="true">
            {#if item.type === "checkbox"}
              {#if checked?.[item.value]}
                <BlessIcon name="check" size="xs" />
              {/if}
            {:else if item.type === "radio"}
              {radios?.[item.group] === item.value ? "●" : ""}
            {:else if "icon" in item && item.icon}
              {item.icon}
            {/if}
          </span>
          <span class="bless-menu__text">{item.label}</span>
          {#if "shortcut" in item && item.shortcut}
            <BlessKbd class="bless-menu__shortcut">{item.shortcut}</BlessKbd>
          {/if}
        </svelte:element>
      {:else}
        {@const Tag = t.is}
        <Tag
          {...t.attrs}
          class={[
            "bless-menu__item",
            "danger" in item && item.danger ? "bless-menu__item--danger" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {role}
          tabindex="-1"
          aria-checked={item.type === "checkbox"
            ? !!checked?.[item.value]
            : item.type === "radio"
              ? radios?.[item.group] === item.value
              : undefined}
          aria-disabled={item.disabled || undefined}
          onclick={() => activate(item)}
          onkeydown={(e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              activate(item);
            }
          }}
          onmouseenter={onItemEnter}
        >
          <span class="bless-menu__mark" aria-hidden="true">
            {#if item.type === "checkbox"}
              {#if checked?.[item.value]}
                <BlessIcon name="check" size="xs" />
              {/if}
            {:else if item.type === "radio"}
              {radios?.[item.group] === item.value ? "●" : ""}
            {:else if "icon" in item && item.icon}
              {item.icon}
            {/if}
          </span>
          <span class="bless-menu__text">{item.label}</span>
          {#if "shortcut" in item && item.shortcut}
            <BlessKbd class="bless-menu__shortcut">{item.shortcut}</BlessKbd>
          {/if}
        </Tag>
      {/if}
    {/if}
  {/each}
</div>