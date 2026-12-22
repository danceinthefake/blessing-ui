<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessChat {
    id: string | number;
    title: string;
    /** the time of the last message: a Date, a timestamp in ms, or a date string */
    time: Date | number | string;
  }

  export interface BlessChatHistoryLabels {
    title: string;
    search: string;
    none: string;
    today: string;
    yesterday: string;
    week: string;
    month: string;
    older: string;
    rename: string;
    remove: string;
  }

  export interface BlessChatHistoryProps extends BlessExpressionOptions {
    chats: BlessChat[];
    /** show a search box over the list */
    search?: boolean;
    /** a fixed "now" for the groups */
    now?: Date | number;
    selected?: string | number;
    labels?: Partial<BlessChatHistoryLabels>;
    class?: string;
    onselect?: (id: string | number) => void;
    onrename?: (id: string | number, title: string) => void;
    onremove?: (id: string | number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { toDate } from "@blessing-ui/core/helpers/relativeTime";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/components/BlessChatHistory.css";

  let {
    expression,
    expressionMotion,
    chats,
    search = true,
    now,
    selected = $bindable<string | number | undefined>(),
    labels,
    class: className = "",
    onselect,
    onrename,
    onremove,
    ...rest
  }: BlessChatHistoryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessChatHistory");
  const text = $derived<BlessChatHistoryLabels>({
    title: "Chats",
    search: "Search chats",
    none: "No chats found",
    today: "Today",
    yesterday: "Yesterday",
    week: "Previous 7 days",
    month: "Previous 30 days",
    older: "Older",
    rename: "Rename",
    remove: "Delete",
    ...(pack() as Partial<BlessChatHistoryLabels>),
    ...labels,
  });

  let mounted = $state(false);
  $effect(() => {
    mounted = true;
  });

  let query = $state("");
  let editing = $state<string | number | undefined>();
  let draft = $state("");
  let root = $state<HTMLElement | undefined>();

  function day(d: Date) {
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  }

  const groups = $derived.by(() => {
    const q = query.trim().toLowerCase();
    const list = chats
      .filter((c) => !q || c.title.toLowerCase().includes(q))
      .sort((a, b) => +toDate(b.time) - +toDate(a.time));
    if (!mounted && now === undefined)
      return list.length ? [{ key: "all", title: "", chats: list }] : [];
    const today = day(new Date(now ?? Date.now()));
    const keys = ["today", "yesterday", "week", "month", "older"] as const;
    const out = keys.map((key) => ({ key, title: text[key], chats: [] as BlessChat[] }));
    for (const c of list) {
      const ago = Math.round((today - day(toDate(c.time))) / 86_400_000);
      out[ago <= 0 ? 0 : ago === 1 ? 1 : ago <= 7 ? 2 : ago <= 30 ? 3 : 4]!.chats.push(c);
    }
    return out.filter((g) => g.chats.length);
  });

  function startRename(c: BlessChat) {
    editing = c.id;
    draft = c.title;
    tick().then(() => root?.querySelector<HTMLInputElement>(".bless-chats__edit")?.select());
  }

  function onEnter(e: KeyboardEvent) {
    if (isComposing(e)) return;
    e.preventDefault();
    save();
  }

  function save() {
    const id = editing;
    if (id === undefined) return;
    editing = undefined;
    const t = draft.trim();
    if (t && t !== chats.find((c) => c.id === id)?.title) onrename?.(id, t);
  }

  function open(c: BlessChat) {
    selected = c.id;
    onselect?.(c.id);
  }
</script>

<nav
  bind:this={root}
  class={["bless-chats", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#if search}
    <BlessInput
      class="bless-chats__search"
      type="search"
      size="sm"
      aria-label={text.search}
      placeholder={text.search}
      bind:value={query}
    />
  {/if}
  {#if !groups.length}
    <p class="bless-chats__none" role="status">{text.none}</p>
  {/if}
  {#each groups as g (g.key)}
    <section class="bless-chats__group" aria-label={g.title || undefined}>
      {#if g.title}
        <p class="bless-chats__date" aria-hidden="true">{g.title}</p>
      {/if}
      <ul class="bless-stagger bless-chats__list">
        {#each g.chats as c (c.id)}
          <li
            class={["bless-chats__item", selected === c.id ? "is-selected" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {#if editing === c.id}
              <input
                bind:value={draft}
                class="bless-chats__edit"
                aria-label={text.rename}
                onkeydown={(e) => {
                  if (e.key === "Enter") onEnter(e);
                  if (e.key === "Escape" && !isComposing(e)) {
                    e.preventDefault();
                    editing = undefined;
                  }
                }}
                onblur={save}
              />
            {:else}
              <button
                type="button"
                class="bless-chats__open"
                aria-current={selected === c.id ? "page" : undefined}
                onclick={() => open(c)}
              >
                {c.title}
              </button>
              <span class="bless-chats__actions">
                <button
                  type="button"
                  class="bless-chats__act"
                  aria-label={`${text.rename}: ${c.title}`}
                  title={text.rename}
                  onclick={() => startRename(c)}
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    <path d="M10.5 2.5l3 3L6 13H3v-3z" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="bless-chats__act"
                  aria-label={`${text.remove}: ${c.title}`}
                  title={text.remove}
                  onclick={() => onremove?.(c.id)}
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5" />
                  </svg>
                </button>
              </span>
            {/if}
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</nav>
