<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessArticleSection {
    title: string;
    body: string;
  }

  export interface BlessKnowledgeArticleLabels {
    updated: (date: string) => string;
    minutes: (n: number) => string;
    contents: string;
    helpful: string;
    yes: string;
    no: string;
    thanks: string;
    related: string;
  }

  export interface BlessKnowledgeArticleProps extends BlessExpressionOptions {
    title: string;
    updated?: string;
    sections: BlessArticleSection[];
    related?: { title: string; href: string }[];
    labels?: Partial<BlessKnowledgeArticleLabels>;
    onhelpful?: (yes: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessToc from "./BlessToc.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessKnowledgeArticle.css";

  let {
    expression,
    expressionMotion,
    title,
    updated,
    sections,
    related,
    labels,
    onhelpful,
    class: className = "",
    ...rest
  }: BlessKnowledgeArticleProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessKnowledgeArticle");
  const text = $derived<BlessKnowledgeArticleLabels>({
    updated: (d: string) => `Last changed ${d}`,
    minutes: (n: number) => `${n} min read`,
    contents: "In this article",
    helpful: "Did this article help you?",
    yes: "Yes",
    no: "No",
    thanks: "Thank you. Your answer helps us make the help pages better.",
    related: "Related articles",
    ...(pack() as Partial<BlessKnowledgeArticleLabels>),
    ...labels,
  });

  const baseId = $props.id();
  const toc = $derived(sections.map((s, i) => ({ id: `${baseId}-s${i}`, label: s.title })));
  const minutes = $derived(
    Math.max(1, Math.round(sections.reduce((n, s) => n + s.body.split(/\s+/).length, 0) / 200)),
  );

  const paras = (b: string) =>
    b
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

  let answered = $state(false);

  let receipt: HTMLSpanElement | undefined = $state();

  async function vote(yes: boolean) {
    answered = true;
    onhelpful?.(yes);
    await tick();
    receipt?.focus();
  }
</script>

<article class={["bless-kb", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <header class="bless-kb__head">
    <h2 class="bless-kb__title">{title}</h2>
    <div class="bless-kb__meta">
      {#if updated}
        <span>{text.updated(updated)}</span>
      {/if}
      <span>{text.minutes(minutes)}</span>
    </div>
  </header>
  {#if sections.length > 1}
    <BlessToc items={toc} label={text.contents} class="bless-kb__toc" />
  {/if}
  {#each sections as s, i (i)}
    <section class="bless-kb__section" aria-labelledby={toc[i]!.id}>
      <h3 id={toc[i]!.id} class="bless-kb__heading" tabindex="-1">{s.title}</h3>
      {#each paras(s.body) as p, j (j)}
        <div class="bless-kb__para">{p}</div>
      {/each}
    </section>
  {/each}
  <footer class="bless-kb__foot">
    <div class="bless-kb__ask" role="group" aria-label={text.helpful}>
      {#if !answered}
        <span>{text.helpful}</span>
        <button type="button" onclick={() => vote(true)}>{text.yes}</button>
        <button type="button" onclick={() => vote(false)}>{text.no}</button>
      {:else}
        <span bind:this={receipt} tabindex="-1" role="status">✓ {text.thanks}</span>
      {/if}
    </div>
    {#if related?.length}
      <nav class="bless-kb__related" aria-label={text.related}>
        <div class="bless-kb__label" aria-hidden="true">{text.related}</div>
        <ul role="list">
          {#each related as r (r.href)}
            <li><a class="bless-reference" href={r.href}>{r.title}</a></li>
          {/each}
        </ul>
      </nav>
    {/if}
  </footer>
</article>
