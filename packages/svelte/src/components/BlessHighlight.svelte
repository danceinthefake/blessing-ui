<script module lang="ts">
  export interface BlessHighlightProps {
    text: string;
    /** a search: its words are marked; or a list of terms, each marked as written */
    query?: string | string[];
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessHighlight.css";
  import { highlightRanges } from "@blessing-ui/core/helpers/highlight";

  let { text, query, class: className = "", ...rest }: BlessHighlightProps = $props();

  const parts = $derived.by(() => {
    const terms = Array.isArray(query) ? query : (query ?? "").split(/\s+/);
    const out: { text: string; mark: boolean }[] = [];
    let at = 0;
    for (const [a, b] of highlightRanges(text, terms)) {
      if (a > at) out.push({ text: text.slice(at, a), mark: false });
      out.push({ text: text.slice(a, b), mark: true });
      at = b;
    }
    if (at < text.length) out.push({ text: text.slice(at), mark: false });
    return out;
  });
</script>

<span class={["bless-highlight", className].filter(Boolean).join(" ")} {...rest}
  >{#each parts as p, i (i)}{#if p.mark}<mark class="bless-highlight__mark">{p.text}</mark
      >{:else}{p.text}{/if}{/each}</span
>
