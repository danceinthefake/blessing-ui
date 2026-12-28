<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLiveUpdate {
    id: string;
    /** when, as text, for example "14:32" */
    time: string;
    title?: string;
    body: string;
    /** stays on top */
    pinned?: boolean;
    /** a key moment, marked in the list */
    key?: boolean;
  }

  export interface BlessLiveBlogLabels {
    title: string;
    live: string;
    pinned: string;
    key: string;
    show: (count: number) => string;
  }

  export interface BlessLiveBlogProps extends BlessExpressionOptions {
    /** newest first */
    updates: BlessLiveUpdate[];
    /** the event is still going on */
    live?: boolean;
    labels?: Partial<BlessLiveBlogLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick, untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessLiveBlog.css";

  let {
    expression,
    expressionMotion,
    updates,
    live = false,
    labels,
    class: className = "",
    ...rest
  }: BlessLiveBlogProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLiveBlog");
  const text = $derived<BlessLiveBlogLabels>({
    title: "Live updates",
    live: "Live",
    pinned: "Pinned",
    key: "Key moment",
    show: (n: number) => (n === 1 ? "Show 1 new update" : `Show ${n} new updates`),
    ...(pack() as Partial<BlessLiveBlogLabels>),
    ...labels,
  });

  // updates that came while the reader reads wait behind a button, so the page does not jump
  let shown = $state<Set<string> | undefined>(undefined);
  const shownIds = $derived(shown ?? new Set(updates.map((u) => u.id)));

  // the first updates to load are the page itself, not news: show them at once;
  // updates removed from the list do not count
  $effect(() => {
    const ids = updates.map((u) => u.id);
    untrack(() => {
      if (!ids.length) {
        if (shown && shown.size > 0) shown = new Set();
        return;
      }
      if (!shown || shown.size === 0) {
        shown = new Set(ids);
        return;
      }
      const idSet = new Set(ids);
      const pruned = [...shown].filter((id) => idSet.has(id));
      if (pruned.length !== shown.size) {
        shown = new Set(pruned);
      }
    });
  });

  const waiting = $derived(updates.filter((u) => !shownIds.has(u.id)));
  const visible = $derived(updates.filter((u) => shownIds.has(u.id)));
  const pinned = $derived(visible.filter((u) => u.pinned));
  const regular = $derived(visible.filter((u) => !u.pinned));

  let list = $state<HTMLElement | undefined>();

  async function reveal() {
    shown = new Set(updates.map((u) => u.id));
    await tick();
    list?.querySelector<HTMLElement>(".bless-live__update:not(.is-pinned)")?.focus();
  }
</script>

<section
  class={["bless-live", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-live__head">
    {#if live}
      <span class="bless-live__badge">
        <span class="bless-live__dot" aria-hidden="true"></span>{text.live}
      </span>
    {/if}
    {#if waiting.length}
      <button type="button" class="bless-live__new" onclick={reveal}>
        ↑ {text.show(waiting.length)}
      </button>
    {/if}
    <span class="bless-sr" role="status">{waiting.length ? text.show(waiting.length) : ""}</span>
  </div>
  <ol bind:this={list} class="bless-stagger bless-live__list" role="list">
    {#each [...pinned, ...regular] as u (u.id)}
      <li
        class={["bless-live__update", u.pinned ? "is-pinned" : "", u.key ? "is-key" : ""]
          .filter(Boolean)
          .join(" ")}
        tabindex="-1"
      >
        <div class="bless-live__card">
          <div class="bless-live__meta">
            <time class="bless-live__time">{u.time}</time>
            {#if u.pinned}
              <span class="bless-live__tag">{text.pinned}</span>
            {/if}
            {#if u.key}
              <span class="bless-live__tag is-key">★ {text.key}</span>
            {/if}
          </div>
          {#if u.title}
            <h3 class="bless-live__title">{u.title}</h3>
          {/if}
          <p class="bless-live__body">{u.body}</p>
        </div>
      </li>
    {/each}
  </ol>
</section>
