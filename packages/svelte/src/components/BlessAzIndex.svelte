<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAzItem {
    label: string;
    href?: string;
  }

  export interface BlessAzIndexLabels {
    letters: string;
    other: string;
  }

  export interface BlessAzIndexProps extends BlessExpressionOptions {
    items: BlessAzItem[];
    /** the letters of the bar; names that start with another sign go under "#" */
    letters?: string;
    locale?: string;
    labels?: Partial<BlessAzIndexLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessAzIndex.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    items,
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessAzIndexProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const id = $props.id();
  const pack = useLabelPack("BlessAzIndex");
  const text = $derived<BlessAzIndexLabels>({
    letters: "Jump to a letter",
    other: "Other",
    ...(pack() as Partial<BlessAzIndexLabels>),
    ...labels,
  });

  const bar = $derived([...letters, "#"]);

  function keyOf(s: string): string {
    const c = s.trim().normalize("NFD").replace(/\p{M}/gu, "").charAt(0).toUpperCase();
    return letters.includes(c) && c ? c : "#";
  }

  const groups = $derived.by(() => {
    const coll = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
    const m = new Map<string, BlessAzItem[]>();
    for (const it of [...items].sort((a, b) => coll.compare(a.label, b.label))) {
      const k = keyOf(it.label);
      m.set(k, [...(m.get(k) ?? []), it]);
    }
    return bar.filter((l) => m.has(l)).map((l) => ({ letter: l, list: m.get(l)! }));
  });

  const has = $derived(new Set(groups.map((g) => g.letter)));
  let barHeight = $state(0);
  const anchor = (l: string) => `${id}-${l === "#" ? "other" : l}`;
</script>

<div class={["bless-az", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <nav bind:offsetHeight={barHeight} class="bless-az__bar" aria-label={text.letters}>
    <ul role="list">
      {#each bar as l (l)}
        <li>
          {#if has.has(l)}
            <a href={`#${anchor(l)}`}>{l}</a>
          {:else}
            <span aria-hidden="true">{l}</span>
          {/if}
        </li>
      {/each}
    </ul>
  </nav>
  {#each groups as g (g.letter)}
    <section
      id={anchor(g.letter)}
      class="bless-az__group"
      style:--_bar={`${barHeight}px`}
      tabindex="-1"
      aria-labelledby={`${anchor(g.letter)}-h`}
    >
      <h3 id={`${anchor(g.letter)}-h`} class="bless-az__letter">
        <span aria-hidden="true">{g.letter}</span>
        {#if g.letter === "#"}
          <span class="bless-sr">{text.other}</span>
        {:else}
          <span class="bless-sr">{g.letter}</span>
        {/if}
      </h3>
      <ul class="bless-az__list" role="list">
        {#each g.list as it, idx (`${it.label}-${idx}`)}
          <li>
            {#if it.href}
              <a class="bless-reference" href={it.href}>{it.label}</a>
            {:else}
              <span>{it.label}</span>
            {/if}
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
