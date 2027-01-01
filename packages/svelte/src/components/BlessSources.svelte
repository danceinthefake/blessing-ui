<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSource {
    title: string;
    url: string;
    /** the name of the site; default: the host of the URL without `www.` */
    site?: string;
    /** a short quote or summary of what the reply takes from it */
    snippet?: string;
  }

  export interface BlessSourcesLabels {
    title: string;
  }

  export interface BlessSourcesProps extends BlessExpressionOptions {
    sources: BlessSource[];
    /** the start of the ids of the items: item 2 is `<id>-2`, so a mark `[2]` in the reply can link to `#<id>-2` */
    id?: string;
    labels?: Partial<BlessSourcesLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessSources.css";

  let {
    expression,
    expressionMotion,
    sources,
    id,
    labels,
    class: className = "",
    ...rest
  }: BlessSourcesProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSources");
  const text = $derived<BlessSourcesLabels>({
    title: "Sources",
    ...(pack() as Partial<BlessSourcesLabels>),
    ...labels,
  });

  const auto = $props.id();
  const base = $derived(id ?? `bless-src-${auto}`);

  function host(url: string): string {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }
</script>

<section
  class={["bless-sources", className].filter(Boolean).join(" ")}
  aria-labelledby={`${base}-title`}
  {...rest}
  {...expressionFrame()}
>
  <p id={`${base}-title`} class="bless-sources__title">{text.title}</p>
  <ol class="bless-stagger bless-sources__list">
    {#each sources as s, i (s.url + i)}
      <li id={`${base}-${i + 1}`} class="bless-destination bless-sources__item" tabindex="-1">
        <span class="bless-sources__num" aria-hidden="true">{i + 1}</span>
        <div class="bless-sources__main">
          <a class="bless-sources__link" href={s.url}>{s.title}</a>
          <span class="bless-sources__site">{s.site ?? host(s.url)}</span>
          {#if s.snippet}
            <p class="bless-sources__snippet">{s.snippet}</p>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
</section>
