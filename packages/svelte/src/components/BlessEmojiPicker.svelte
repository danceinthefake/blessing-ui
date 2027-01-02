<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessEmoji, BlessEmojiGroup } from "@blessing-ui/core/helpers/emoji";

  export type { BlessEmoji, BlessEmojiGroup };

  export interface BlessEmojiPickerLabels extends Record<BlessEmojiGroup, string> {
    search: string;
    groups: string;
    recent: string;
    results: string;
    empty: string;
  }

  export interface BlessEmojiPickerProps extends BlessExpressionOptions {
    /** the set to offer; the default is the built-in one */
    emojis?: BlessEmoji[];
    /** emoji per row */
    columns?: number;
    /** how many recent emoji to keep; 0 hides the row */
    recentLimit?: number;
    /** keep the recent emoji in localStorage under this key (read after mount) */
    persist?: string;
    /** the chars of the recent emoji, newest first */
    recent?: string[];
    labels?: Partial<BlessEmojiPickerLabels>;
    class?: string;
    onselect?: (emoji: BlessEmoji) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount, tick } from "svelte";
  import { blessEmojiGroupIcons, blessEmojis } from "@blessing-ui/core/helpers/emoji";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { readJson, writeJson } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useRovingFocus } from "../runes/useRovingFocus.svelte";
  import "@blessing-ui/core/styles/components/BlessEmojiPicker.css";

  let {
    expression,
    expressionMotion,
    emojis,
    columns = 8,
    recentLimit = 16,
    persist,
    recent = $bindable<string[]>([]),
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessEmojiPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEmojiPicker");
  const uid = $props.id();

  const text = $derived<BlessEmojiPickerLabels>({
    search: "Search emoji",
    groups: "Emoji groups",
    recent: "Recent",
    results: "Results",
    empty: "No emoji found",
    smileys: "Smileys",
    people: "People",
    nature: "Animals and nature",
    food: "Food and drink",
    activities: "Activities",
    travel: "Travel and places",
    objects: "Objects",
    symbols: "Symbols",
    ...(pack() as Partial<BlessEmojiPickerLabels>),
    ...labels,
  });

  type Section = { key: string; title: string; items: BlessEmoji[] };

  const all = $derived(emojis ?? blessEmojis);
  const groups = $derived([...new Set(all.map((e) => e.group))] as BlessEmojiGroup[]);
  let query = $state("");

  const sections = $derived.by<Section[]>(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      const hits = all.filter(
        (e) =>
          e.name.toLowerCase().includes(q) || e.keywords?.some((k) => k.toLowerCase().includes(q)),
      );
      return hits.length ? [{ key: "results", title: text.results, items: hits }] : [];
    }
    const out: Section[] = [];
    const byChar = new Map(all.map((e) => [e.char, e]));
    const mine = recent.map((c) => byChar.get(c)).filter((e): e is BlessEmoji => !!e);
    if (recentLimit && mine.length) {
      out.push({ key: "recent", title: text.recent, items: mine });
    }
    for (const g of groups) {
      out.push({ key: g, title: text[g], items: all.filter((e) => e.group === g) });
    }
    return out;
  });

  const flat = $derived(sections.flatMap((s) => s.items));

  // one tab stop in the grid; the arrows move it
  let active = $state(0);
  const shown = $derived(flat[Math.min(active, flat.length - 1)]);
  let grid = $state<HTMLElement | undefined>(undefined);
  let bar = $state<HTMLElement | undefined>(undefined);
  useRovingFocus(() => bar);

  const storeKey = $derived(persist ? `bless-emoji:${persist}` : null);

  onMount(() => {
    // read after mount, so a server-rendered page and its first client render agree
    const saved = storeKey ? readJson(storeKey) : null;
    if (Array.isArray(saved) && !recent.length) {
      recent = saved.filter((v): v is string => typeof v === "string");
    }
  });

  function buttons(): HTMLElement[] {
    return Array.from(grid?.querySelectorAll<HTMLElement>("[data-i]") ?? []);
  }

  async function focusAt(i: number) {
    active = i;
    await tick();
    const el = buttons()[i];
    el?.focus();
    el?.scrollIntoView?.({ block: "nearest" });
  }

  /** [section, index in it] of a flat index */
  function locate(i: number): [number, number] {
    let n = i;
    for (const [s, sec] of sections.entries()) {
      if (n < sec.items.length) return [s, n];
      n -= sec.items.length;
    }
    return [0, 0];
  }

  function start(s: number): number {
    return sections.slice(0, s).reduce((n, sec) => n + sec.items.length, 0);
  }

  function onGridKey(e: KeyboardEvent) {
    if (!sections.length) return;
    // a narrow or touch picker shows fewer columns than `columns`
    const row = grid?.querySelector(".bless-emoji__items");
    const tracks = row && getComputedStyle(row).gridTemplateColumns;
    const cols = tracks?.endsWith("px") ? tracks.split(" ").length : columns;
    const last = flat.length - 1;
    const [s, i] = locate(active);
    const sec = sections[s];
    if (!sec) return;
    const len = sec.items.length;
    let next: number | undefined;
    switch (logicalKey(e)) {
      case "ArrowRight":
        next = Math.min(active + 1, last);
        break;
      case "ArrowLeft":
        next = Math.max(active - 1, 0);
        break;
      case "ArrowDown":
        // the next row, or the first row of the next section, in the same column
        if (i + cols < len) next = active + cols;
        else if (s + 1 < sections.length) {
          next = start(s + 1) + Math.min(i % cols, sections[s + 1]!.items.length - 1);
        }
        break;
      case "ArrowUp":
        if (i - cols >= 0) next = active - cols;
        else if (s > 0) {
          const prev = sections[s - 1]!.items.length;
          next =
            start(s - 1) + Math.min(Math.floor((prev - 1) / cols) * cols + (i % cols), prev - 1);
        }
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
    }
    if (next === undefined) return;
    e.preventDefault();
    focusAt(next);
  }

  function onSearchKey(e: KeyboardEvent) {
    if (isComposing(e)) return;
    if (e.key === "ArrowDown" && flat.length) {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === "Enter" && flat.length) {
      e.preventDefault();
      pick(flat[0]!);
    }
  }

  function jump(g: string) {
    const s = sections.findIndex((sec) => sec.key === g);
    if (s >= 0) focusAt(start(s));
  }

  async function pick(e: BlessEmoji) {
    onselect?.(e);
    if (!recentLimit) return;
    const next = [e.char, ...recent.filter((c) => c !== e.char)].slice(0, recentLimit);
    recent = next;
    if (storeKey) writeJson(storeKey, next);
    // a new recent row shifts every index, so keep the Tab stop on the focused emoji
    await tick();
    const held = buttons().indexOf(document.activeElement as HTMLElement);
    if (held >= 0) active = held;
  }
</script>

<div
  class={["bless-emoji", className].filter(Boolean).join(" ")}
  style:--_cols={columns}
  {...rest}
  {...expressionFrame()}
>
  <input
    bind:value={query}
    type="search"
    class="bless-emoji__search"
    aria-label={text.search}
    placeholder={text.search}
    aria-controls={`${uid}-grid`}
    onkeydown={onSearchKey}
    oninput={() => (active = 0)}
  />
  {#if !query}
    <div bind:this={bar} class="bless-emoji__groups" role="toolbar" aria-label={text.groups}>
      {#each groups as g (g)}
        <button
          type="button"
          class="bless-emoji__group"
          aria-label={text[g]}
          title={text[g]}
          onclick={() => jump(g)}
        >
          <span aria-hidden="true">{blessEmojiGroupIcons[g]}</span>
        </button>
      {/each}
    </div>
  {/if}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div id={`${uid}-grid`} bind:this={grid} class="bless-emoji__grid" onkeydown={onGridKey}>
    {#each sections as sec, s (sec.key)}
      <section class="bless-emoji__section">
        <!-- a label, not a heading: the picker must not change the outline of the page around it -->
        <div id={`${uid}-${sec.key}`} class="bless-emoji__title">{sec.title}</div>
        <div class="bless-emoji__items" role="group" aria-labelledby={`${uid}-${sec.key}`}>
          {#each sec.items as e, i (e.char)}
            <button
              type="button"
              class="bless-emoji__item"
              data-i={start(s) + i}
              tabindex={start(s) + i === active ? 0 : -1}
              aria-label={e.name}
              title={e.name}
              onfocus={() => {
                active = start(s) + i;
              }}
              onclick={() => pick(e)}
            >
              {e.char}
            </button>
          {/each}
        </div>
      </section>
    {/each}
    {#if !sections.length}
      <p class="bless-emoji__empty" role="status">{text.empty}</p>
    {/if}
  </div>
  <!-- a title does not show on focus: the keyboard gets the name here -->
  {#if shown}
    <div class="bless-emoji__preview" aria-hidden="true">
      <span class="bless-emoji__preview-char">{shown.char}</span>
      <span>{shown.name}</span>
    </div>
  {/if}
</div>
