<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCommandScope {
    key: string;
    group: string;
    label?: string;
  }

  export interface BlessCommandItem {
    label: string;
    value: string;
    group?: string;
    keywords?: string[];
    shortcut?: string;
    icon?: string;
    disabled?: boolean;
  }

  export interface BlessCommandLabels {
    recent: string;
    scope: (label: string) => string;
    clearScope: string;
    scopeHint: (parts: string[]) => string;
  }

  export interface BlessCommandProps extends BlessExpressionOptions {
    items: BlessCommandItem[];
    placeholder?: string;
    label?: string;
    emptyText?: string;
    hotkey?: boolean;
    inline?: boolean;
    filter?: (item: BlessCommandItem, query: string) => boolean;
    scopes?: BlessCommandScope[];
    recent?: boolean;
    recentLimit?: number;
    persist?: string;
    open?: boolean;
    history?: string[];
    labels?: Partial<BlessCommandLabels>;
    class?: string;
    onselect?: (item: BlessCommandItem) => void;
    item?: Snippet<[{ item: BlessCommandItem }]>;
    footer?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { readJson, writeJson } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessKbd from "./BlessKbd.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/components/BlessCommand.css";

  let {
    expression,
    expressionMotion,
    items,
    placeholder = "Type a command…",
    label = "Search commands",
    emptyText = "No results.",
    hotkey = true,
    inline = false,
    filter: filterFn,
    scopes,
    recent = false,
    recentLimit = 5,
    persist,
    open = $bindable(false),
    history = $bindable<string[]>([]),
    labels,
    class: className = "bless-command",
    onselect,
    item: itemSnippet,
    footer,
    ...rest
  }: BlessCommandProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCommand");
  const text = $derived<BlessCommandLabels>({
    recent: "Recent",
    scope: (l: string) => `Only in ${l}`,
    clearScope: "Search everywhere",
    scopeHint: (parts: string[]) => `Type ${parts.join(", ")}`,
    ...(pack() as Partial<BlessCommandLabels>),
    ...labels,
  });

  const id = $props.id();
  let query = $state("");
  let active = $state(0);
  let input = $state<HTMLInputElement | undefined>();
  let scope = $state<BlessCommandScope | null>(null);

  const defaultFilter = (it: BlessCommandItem, q: string) => {
    const hay = [it.label, ...(it.keywords ?? [])].join(" ").toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  };

  $effect(() => {
    if (scope || !scopes?.length) return;
    const hit = scopes.find((s) => query.startsWith(s.key));
    if (hit) {
      scope = hit;
      query = query.slice(hit.key.length).replace(/^\s+/, "");
    }
  });

  const scopeName = (s: BlessCommandScope) => s.label ?? s.group;

  function clearScope() {
    scope = null;
    tick().then(() => input?.focus());
  }

  const scopeHint = $derived(
    scopes?.length && !scope ? text.scopeHint(scopes.map((s) => `${s.key} ${scopeName(s)}`)) : "",
  );

  const results = $derived.by(() => {
    const q = query.trim().toLowerCase();
    const f = filterFn ?? defaultFilter;
    const pool = scope ? items.filter((it) => it.group === scope!.group) : items;
    return pool.filter((it) => !q || f(it, q));
  });

  const recents = $derived.by(() => {
    if (!recent || query.trim() || scope) return [];
    return history
      .map((v) => items.find((it) => it.value === v && !it.disabled))
      .filter((it): it is BlessCommandItem => !!it)
      .slice(0, recentLimit);
  });

  interface Section {
    key: string;
    label: string;
    items: BlessCommandItem[];
    recent: boolean;
  }

  const sections = $derived.by((): Section[] => {
    const m = new Map<string, BlessCommandItem[]>();
    for (const it of results) m.set(it.group ?? "", [...(m.get(it.group ?? "") ?? []), it]);
    const out: Section[] = [...m.entries()].map(([g, its]) => ({
      key: g,
      label: g,
      items: its,
      recent: false,
    }));
    if (recents.length)
      out.unshift({ key: "\0recent", label: text.recent, items: recents, recent: true });
    return out;
  });

  const flat = $derived(sections.flatMap((s) => s.items));

  const rowId = (it: BlessCommandItem, isRecent: boolean) =>
    `${id}-${isRecent ? "r-" : ""}${it.value}`;

  const activeId = $derived.by(() => {
    let n = 0;
    for (const s of sections)
      for (const it of s.items) if (n++ === active) return rowId(it, s.recent);
    return undefined;
  });

  const offset = (si: number) => sections.slice(0, si).reduce((a, s) => a + s.items.length, 0);

  $effect(() => {
    results;
    active = Math.max(
      0,
      flat.findIndex((it) => !it.disabled),
    );
  });

  $effect(() => {
    scope;
    active = Math.max(
      0,
      flat.findIndex((it) => !it.disabled),
    );
  });

  $effect(() => {
    if (!open) return;
    query = "";
    scope = null;
    tick().then(() => tick().then(() => input?.focus()));
  });

  const storeKey = $derived(persist ? `bless-command:${persist}` : null);

  function remember(it: BlessCommandItem) {
    if (!recent) return;
    const next = [it.value, ...history.filter((v) => v !== it.value)].slice(0, 20);
    history = next;
    if (storeKey) writeJson(storeKey, next);
  }

  function choose(it = flat[active]) {
    if (!it || it.disabled) return;
    remember(it);
    onselect?.(it);
    if (!inline) open = false;
  }

  function move(d: number) {
    const n = flat.length;
    if (!n) return;
    let i = active;
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (!flat[i]!.disabled) break;
    }
    active = i;
    tick().then(() =>
      document.getElementById(activeId ?? "")?.scrollIntoView?.({ block: "nearest" }),
    );
  }

  function onKey(e: KeyboardEvent) {
    if (isComposing(e)) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose();
    } else if (e.key === "Backspace" && !query && scope) {
      e.preventDefault();
      scope = null;
    } else if (e.key === "Home") {
      e.preventDefault();
      active = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      active = flat.length - 1;
    }
  }

  function onHotkey(e: KeyboardEvent) {
    const t = e.target as HTMLElement | null;
    if (t?.closest?.('[contenteditable]:not([contenteditable="false"])')) return;
    if (hotkey && !inline && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open = !open;
    }
  }

  $effect(() => {
    addEventListener("keydown", onHotkey);
    const saved = storeKey ? readJson(storeKey) : null;
    if (Array.isArray(saved) && !history.length)
      history = saved.filter((v): v is string => typeof v === "string");
    return () => removeEventListener("keydown", onHotkey);
  });
</script>

{#snippet commandBox()}
  <div class="bless-command__box">
    <div class="bless-command__search bless-lean--field">
      <span class="bless-command__icon" aria-hidden="true">
        <BlessIcon name="search" size="sm" />
      </span>
      {#if scope}
        <button
          type="button"
          class="bless-command__scope"
          title={text.clearScope}
          aria-label={`${text.scope(scopeName(scope))}. ${text.clearScope}`}
          onclick={clearScope}
        >
          {scopeName(scope)}
          <BlessIcon name="close" size="2xs" />
        </button>
      {/if}
      <input
        bind:this={input}
        bind:value={query}
        type="text"
        class="bless-command__input"
        {placeholder}
        role="combobox"
        aria-label={scope ? `${label}: ${text.scope(scopeName(scope))}` : label}
        aria-autocomplete="list"
        aria-expanded={true}
        aria-controls={`${id}-list`}
        aria-activedescendant={activeId}
        aria-describedby={scopeHint ? `${id}-hint` : undefined}
        autocomplete="off"
        spellcheck={false}
        onkeydown={onKey}
      />
      {#if !inline}
        <BlessKbd>Esc</BlessKbd>
      {/if}
    </div>
    {#if scopeHint}
      <p id={`${id}-hint`} class="bless-command__hint">{scopeHint}</p>
    {/if}
    <div id={`${id}-list`} class="bless-command__list" role="listbox" aria-label={label}>
      {#each sections as s, si (s.key)}
        <div
          role="group"
          aria-labelledby={s.label ? `${id}-g-${si}` : undefined}
          class="bless-command__section"
        >
          {#if s.label}
            <div id={`${id}-g-${si}`} class="bless-command__group" aria-hidden="true">
              {s.label}
            </div>
          {/if}
          {#each s.items as it, k (it.value)}
            <!-- svelte-ignore a11y_interactive_supports_focus, a11y_click_events_have_key_events (the input owns focus through aria-activedescendant and handles the keys; the click is for the pointer) -->
            <div
              id={rowId(it, s.recent)}
              class={[
                "bless-command__item",
                active === offset(si) + k ? "bless-command__item--active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              role="option"
              aria-selected={active === offset(si) + k}
              aria-disabled={it.disabled || undefined}
              onmousemove={() => (active = offset(si) + k)}
              onclick={() => choose(it)}
            >
              <span class="bless-command__mark" aria-hidden="true">{it.icon ?? ""}</span>
              <span class="bless-command__label">
                {#if itemSnippet}
                  {@render itemSnippet({ item: it })}
                {:else}
                  {it.label}
                {/if}
              </span>
              {#if it.shortcut}
                <BlessKbd class="bless-command__shortcut">{it.shortcut}</BlessKbd>
              {/if}
            </div>
          {/each}
        </div>
      {/each}
    </div>
    <p class="bless-command__empty" role="status">{flat.length ? "" : emptyText}</p>
    {#if footer}
      <div class="bless-command__footer">{@render footer()}</div>
    {/if}
  </div>
{/snippet}

{#if inline}
  <div
    class={["bless-command", "bless-command--inline", className].filter(Boolean).join(" ")}
    {...rest}
    {...expressionFrame()}
  >
    {@render commandBox()}
  </div>
{:else}
  <BlessModal bind:open size="md" class={className} {...rest} {expression} {expressionMotion}>
    {@render commandBox()}
  </BlessModal>
{/if}
