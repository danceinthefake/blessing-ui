<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSearchResultProps extends BlessExpressionOptions {
    title: string;
    href: string;
    snippet?: string;
    /** the words to mark in the title and the snippet */
    query?: string | string[];
    /** for example "Help article" or "PDF" */
    kind?: string;
    /** the date as text */
    date?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import BlessHighlight from "./BlessHighlight.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessSearchResult.css";

  let {
    expression,
    expressionMotion,
    title,
    href,
    snippet,
    query,
    kind,
    date,
    class: className = "",
    ...rest
  }: BlessSearchResultProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const crumbs = $derived.by(() => {
    try {
      const u = new URL(href, "https://x.invalid");
      const host = u.host === "x.invalid" ? "" : u.host.replace(/^www\./, "");
      return [host, ...u.pathname.split("/").filter(Boolean).map(decodeURIComponent)]
        .filter(Boolean)
        .join(" › ");
    } catch {
      return href;
    }
  });
</script>

<article
  class={["bless-result", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-result__where">
    {#if kind}
      <span class="bless-result__kind">{kind}</span>
    {/if}
    <span class="bless-result__url">{crumbs}</span>
  </div>
  <h3 class="bless-result__title">
    <a class="bless-reference" {href}><BlessHighlight text={title} {query} /></a>
  </h3>
  {#if snippet || date}
    <div class="bless-result__snippet">
      {#if date}
        <span class="bless-result__date">{date} — </span>
      {/if}
      {#if snippet}
        <BlessHighlight text={snippet} {query} />
      {/if}
    </div>
  {/if}
</article>
