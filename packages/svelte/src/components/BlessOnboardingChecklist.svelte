<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessChecklistItem {
    id: string;
    label: string;
    description?: string;
    action?: string;
  }

  export interface BlessOnboardingChecklistLabels {
    progress: (done: number, total: number) => string;
    complete: string;
    dismiss: string;
  }

  export interface BlessOnboardingChecklistProps extends BlessExpressionOptions {
    items: BlessChecklistItem[];
    title?: string;
    persist?: string;
    floating?: boolean;
    dismissible?: boolean;
    done?: string[];
    collapsed?: boolean;
    dismissed?: boolean;
    labels?: Partial<BlessOnboardingChecklistLabels>;
    class?: string;
    complete?: Snippet;
    onselect?: (item: BlessChecklistItem) => void;
    onfinish?: () => void;
    ondismiss?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { readJson, writeJson } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessCheckbox from "./BlessCheckbox.svelte";
  import BlessProgress from "./BlessProgress.svelte";
  import "@blessing-ui/core/styles/components/BlessOnboardingChecklist.css";

  let {
    expression,
    expressionMotion,
    items,
    title = "Getting started",
    persist,
    floating = false,
    dismissible = true,
    done = $bindable<string[]>([]),
    collapsed = $bindable(false),
    dismissed = $bindable(false),
    labels,
    class: className = "",
    complete: completeSnippet,
    onselect,
    onfinish,
    ondismiss,
    ...rest
  }: BlessOnboardingChecklistProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOnboardingChecklist");
  const text = $derived<BlessOnboardingChecklistLabels>({
    progress: (d, n) => `${d} of ${n} done`,
    complete: "All done — nicely finished.",
    dismiss: "Dismiss",
    ...(pack() as Partial<BlessOnboardingChecklistLabels>),
    ...labels,
  });

  const uid = $props.id();
  const known = $derived(items.filter((i) => done.includes(i.id)).length);
  const total = $derived(items.length);
  const finished = $derived(total > 0 && known === total);
  const storageKey = $derived(persist ? `bless-checklist:${persist}` : null);

  let ready = $state(false);
  // onfinish runs when the list becomes finished, not for a list that starts finished
  let told = untrack(() => finished);
  let saved = "";

  $effect(() => {
    if (typeof window === "undefined") return;
    if (ready) return;
    const key = storageKey;
    const s = key
      ? readJson<{ done?: string[]; collapsed?: boolean; dismissed?: boolean }>(key)
      : null;
    if (s?.done) done = s.done;
    if (typeof s?.collapsed === "boolean") collapsed = s.collapsed;
    if (s?.dismissed) dismissed = true;
    saved = untrack(() => JSON.stringify({ done, collapsed, dismissed }));
    ready = true;
  });

  // like the 0.14 watch: write only a change, not the state that was just read
  $effect(() => {
    if (!ready || !storageKey) return;
    const next = { done, collapsed, dismissed };
    const json = JSON.stringify(next);
    if (json === saved) return;
    saved = json;
    writeJson(storageKey, next);
  });

  $effect(() => {
    if (finished && !told) {
      told = true;
      onfinish?.();
    }
    if (!finished) told = false;
  });

  function close() {
    dismissed = true;
    ondismiss?.();
  }
</script>

{#if !dismissed}
  <section
    class={[
      "bless-checklist",
      floating ? "bless-checklist--floating" : "",
      finished ? "bless-checklist--done" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    aria-labelledby={`${uid}-t`}
    {...rest}
    {...expressionFrame()}
  >
    <header class="bless-checklist__head">
      <button
        type="button"
        class="bless-checklist__toggle"
        aria-expanded={!collapsed}
        aria-controls={`${uid}-b`}
        onclick={() => (collapsed = !collapsed)}
      >
        <span id={`${uid}-t`} class="bless-checklist__title">{title}</span>
        <span class="bless-checklist__count">{known}/{total}</span>
        <span class="bless-checklist__chev" aria-hidden="true">{collapsed ? "▸" : "▾"}</span>
      </button>
      {#if dismissible}
        <button
          type="button"
          class="bless-checklist__close"
          aria-label={text.dismiss}
          onclick={close}
        >
          ×
        </button>
      {/if}
    </header>
    <BlessProgress
      value={known}
      max={Math.max(1, total)}
      size="sm"
      label={text.progress(known, total)}
    />
    {#if !collapsed}
      <div id={`${uid}-b`} class="bless-checklist__body">
        <ul class="bless-stagger bless-checklist__list" role="list">
          {#each items as it (it.id)}
            <li class="bless-checklist__item">
              <BlessCheckbox bind:checked={done} value={it.id} description={it.description}>
                {it.label}
              </BlessCheckbox>
              {#if it.action && !done.includes(it.id)}
                <BlessButton size="sm" variant="outline" onclick={() => onselect?.(it)}>
                  {it.action}
                </BlessButton>
              {/if}
            </li>
          {/each}
        </ul>
        {#if finished}
          <p class="bless-checklist__all" role="status">
            {#if completeSnippet}
              {@render completeSnippet()}
            {:else}
              {text.complete}
            {/if}
          </p>
        {/if}
      </div>
    {/if}
  </section>
{/if}
