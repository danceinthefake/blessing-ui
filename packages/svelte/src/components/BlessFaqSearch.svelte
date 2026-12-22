<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFaq {
    question: string;
    answer: string;
  }

  /** The text split into parts, with the parts that match the query marked; the case does not matter. */
  export function markParts(text: string, query: string): { text: string; hit: boolean }[] {
    const q = query.trim();
    if (!q) return [{ text, hit: false }];
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    return text
      .split(re)
      .filter(Boolean)
      .map((t) => ({ text: t, hit: t.toLowerCase() === q.toLowerCase() }));
  }

  export interface BlessFaqSearchLabels {
    search: string;
    none: string;
    count: (shown: number, total: number) => string;
  }

  export interface BlessFaqSearchProps extends BlessExpressionOptions {
    items: BlessFaq[];
    labels?: Partial<BlessFaqSearchLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/components/BlessFaqSearch.css";

  let {
    expression,
    expressionMotion,
    items,
    labels,
    class: className = "",
    ...rest
  }: BlessFaqSearchProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFaqSearch");
  const text = $derived<BlessFaqSearchLabels>({
    search: "Search the questions",
    none: "No question matches. Try other words.",
    count: (s: number, t: number) => `${s} of ${t} questions`,
    ...(pack() as Partial<BlessFaqSearchLabels>),
    ...labels,
  });

  let query = $state("");
  let opened = $state(new Set<number>());

  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return items
      .map((f, i) => ({ ...f, i }))
      .filter(
        (f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
      );
  });

  function isOpen(i: number) {
    return query.trim() ? true : opened.has(i);
  }

  function toggle(i: number, e: Event) {
    if (query.trim()) return;
    const now = (e.target as HTMLDetailsElement).open;
    const s = new Set(opened);
    if (now) s.add(i);
    else s.delete(i);
    opened = s;
  }
</script>

<div class={["bless-faq", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <BlessInput
    bind:value={query}
    class="bless-faq__search"
    type="search"
    aria-label={text.search}
    placeholder={text.search}
  />
  <p class="bless-faq__count" role="status">
    {query.trim() ? (shown.length ? text.count(shown.length, items.length) : text.none) : ""}
  </p>
  {#each shown as f (f.i)}
    <details class="bless-faq__item" open={isOpen(f.i)} ontoggle={(e) => toggle(f.i, e)}>
      <summary class="bless-faq__question">
        {#each markParts(f.question, query) as p, k (k)}
          {#if p.hit}
            <mark class="bless-faq__mark">{p.text}</mark>
          {:else}
            {p.text}
          {/if}
        {/each}
      </summary>
      <p class="bless-faq__answer">
        {#each markParts(f.answer, query) as p, k (k)}
          {#if p.hit}
            <mark class="bless-faq__mark">{p.text}</mark>
          {:else}
            {p.text}
          {/if}
        {/each}
      </p>
    </details>
  {/each}
</div>
