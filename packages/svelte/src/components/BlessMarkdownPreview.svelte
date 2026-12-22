<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessLabelsFull } from "@blessing-ui/core/locales/types";
  import type { BlessMarkdownProps } from "./BlessMarkdown.svelte";

  export type BlessMarkdownPreviewLabels = BlessLabelsFull["BlessMarkdownPreview"];
  export interface BlessMarkdownPreviewProps extends BlessExpressionOptions {
    /** Bind the draft to retain edits outside the preview. */
    source?: string;
    /** Supply the lexer from marked. */
    lexer: BlessMarkdownProps["lexer"];
    variant?: "editorial" | "studio" | "story";
    /** Studio pane selection. */
    view?: "write" | "split" | "preview";
    level?: BlessMarkdownProps["level"];
    /** Prefix for heading and chapter links on shared pages. */
    idPrefix?: string;
    /** Show the Edit and Done controls in Editorial. */
    editable?: boolean;
    toc?: boolean;
    progress?: boolean;
    codeCopy?: boolean;
    lightbox?: boolean;
    code?: BlessMarkdownProps["code"];
    image?: BlessMarkdownProps["image"];
    labels?: Partial<BlessMarkdownPreviewLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import {
    estimateMarkdownStats,
    extractMarkdownHeadings,
    splitMarkdownChapters,
  } from "@blessing-ui/core/helpers/markdown";
  import { copyText } from "@blessing-ui/core/utils/copyText";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessMarkdown from "./BlessMarkdown.svelte";
  import BlessReadingProgress from "./BlessReadingProgress.svelte";
  import BlessToc from "./BlessToc.svelte";
  import BlessSplitView from "./BlessSplitView.svelte";
  import BlessCodeBlock from "./BlessCodeBlock.svelte";
  import BlessLightbox, { type BlessLightboxItem } from "./BlessLightbox.svelte";
  import "@blessing-ui/core/styles/components/BlessMarkdownPreview.css";

  let {
    expression,
    expressionMotion,
    source = $bindable(""),
    lexer,
    variant = "editorial",
    view = $bindable("split"),
    level = 2,
    idPrefix = "",
    editable = false,
    toc = true,
    progress = true,
    codeCopy = true,
    lightbox = true,
    code,
    image,
    labels,
    class: className = "",
    ...rest
  }: BlessMarkdownPreviewProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMarkdownPreview");
  const text = $derived<BlessMarkdownPreviewLabels>({
    edit: "Edit",
    done: "Done",
    write: "Write",
    split: "Split",
    preview: "Preview",
    modes: "View mode",
    editor: "Markdown source",
    resize: "Resize editor",
    toc: "On this page",
    empty: "Nothing to preview yet.",
    stats: (words, minutes) => `${words} ${words === 1 ? "word" : "words"} · ${minutes} min read`,
    chapter: (n) => `Chapter ${n}`,
    intro: "Introduction",
    copyLink: "Copy link",
    copied: "Copied",
    copyFailed: "Copy failed",
    enlarge: (alt) => `Enlarge image ${alt}`,
    anchor: (title) => `Link to ${title}`,
    note: "Note",
    tip: "Tip",
    important: "Important",
    warning: "Warning",
    caution: "Caution",
    ...pack(),
    ...labels,
  });
  const modes = ["write", "split", "preview"] as const;
  const tokens = $derived(lexer(source));
  const outline = $derived(
    extractMarkdownHeadings(tokens, level, idPrefix).map((h) => ({ ...h, level: h.depth - 1 })),
  );
  const chapters = $derived(splitMarkdownChapters(tokens));
  const firstToken = $derived(chapters[0]?.tokens[0]);
  const hasIntro = $derived(firstToken?.type !== "heading" || firstToken.depth !== 2);
  const stats = $derived(estimateMarkdownStats(source));
  let editing = $state(false);
  let article = $state<HTMLElement>();
  let photos = $state<BlessLightboxItem[]>([]);
  let index = $state(-1);
  let feedback = $state<{ id: string; message: string }>();

  async function copyChapter(id: string) {
    const url = new URL(window.location.href);
    url.hash = id;
    try {
      await copyText(url.href);
      feedback = { id, message: text.copied };
    } catch {
      feedback = { id, message: text.copyFailed };
    }
  }

  $effect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => (feedback = undefined), 2000);
    return () => clearTimeout(timer);
  });
</script>

{#snippet editor()}
  <textarea class="bless-markdown-preview__editor" aria-label={text.editor} bind:value={source}
  ></textarea>
{/snippet}

{#snippet block({ code, lang }: { code: string; lang?: string })}
  <BlessCodeBlock {code} {lang} />
{/snippet}

{#snippet photo({ src, alt, title }: { src: string; alt: string; title?: string })}
  <button
    type="button"
    class="bless-markdown-preview__image"
    aria-label={text.enlarge(alt)}
    onclick={() => {
      photos = [{ src, alt, caption: title }];
      index = 0;
    }}
  >
    <img {src} {alt} {title} loading="lazy" />
  </button>
{/snippet}

{#snippet manuscript(parts: typeof tokens, prefix: string)}
  <BlessMarkdown
    {source}
    lexer={() => parts}
    {level}
    idPrefix={prefix}
    anchors
    measure
    variant={variant === "studio" ? "default" : "editorial"}
    labels={text}
    code={code ?? (codeCopy ? block : undefined)}
    image={image ?? (lightbox ? photo : undefined)}
  />
{/snippet}

{#snippet sheet()}
  <div class="bless-markdown-preview__sheet">
    {#if source.trim()}
      {@render manuscript(tokens, idPrefix)}
    {:else}
      <p class="bless-markdown-preview__empty">{text.empty}</p>
    {/if}
  </div>
{/snippet}

<div
  class={`bless-markdown-preview bless-markdown-preview--${variant} ${className}`}
  {...rest}
  {...expressionFrame()}
>
  {#if variant === "studio"}
    <div class="bless-markdown-preview__bar">
      <div class="bless-markdown-preview__modes" role="group" aria-label={text.modes}>
        {#each modes as mode}
          <button type="button" aria-pressed={view === mode} onclick={() => (view = mode)}>
            {text[mode]}
          </button>
        {/each}
      </div>
      <span>{text.stats(stats.words, stats.minutes)}</span>
    </div>
    {#if view === "write"}
      {@render editor()}
    {:else if view === "preview"}
      {@render sheet()}
    {:else}
      <BlessSplitView breakpoint={721} size={48} max={80} label={text.resize}>
        {#snippet master({ stacked })}
          {@render editor()}
          {#if stacked}{@render sheet()}{/if}
        {/snippet}
        {#snippet detailPane()}{@render sheet()}{/snippet}
      </BlessSplitView>
    {/if}
  {:else if variant === "story" && source.trim()}
    {#each chapters as chapter (chapter.id)}
      {@const id = idPrefix + chapter.id}
      {@const intro = hasIntro && chapter.index === 0}
      <article {id} class="bless-markdown-preview__chapter">
        <div class="bless-markdown-preview__bar">
          <span class="bless-markdown-preview__chapter-tag">
            <span>{intro ? text.intro : text.chapter(chapter.index + (hasIntro ? 0 : 1))}</span>
          </span>
          <button type="button" onclick={() => copyChapter(id)} aria-live="polite">
            {feedback?.id === id ? feedback.message : text.copyLink}
          </button>
        </div>
        {@render manuscript(chapter.tokens, id + "--")}
      </article>
    {/each}
  {:else if variant === "editorial"}
    {#if editable}
      <div class="bless-markdown-preview__bar">
        <button type="button" onclick={() => (editing = !editing)}>
          {editing ? text.done : text.edit}
        </button>
      </div>
    {/if}
    {#if editable && editing}
      {@render editor()}
    {:else if source.trim()}
      {#if progress}<BlessReadingProgress position="sticky" target={article} />{/if}
      <div class="bless-markdown-preview__editorial" bind:this={article}>
        {#if toc && outline.length >= 2}<BlessToc items={outline} label={text.toc} />{/if}
        {@render sheet()}
      </div>
    {:else}
      {@render sheet()}
    {/if}
  {:else}
    {@render sheet()}
  {/if}
  {#if lightbox}<BlessLightbox items={photos} bind:index />{/if}
</div>
