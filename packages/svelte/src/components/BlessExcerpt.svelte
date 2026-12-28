<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessExcerptLabels {
    expand: string;
    collapse: string;
    openReader: string;
    closeReader: string;
    readerTitle: string;
  }

  export interface BlessExcerptProps extends BlessExpressionOptions {
    /** Leaning nameplate label above the excerpt card */
    title?: string;
    /** Optional metadata line in the card header */
    subtitle?: string;
    /** Optional monospace code plate shown in the reader dialog title */
    code?: string;
    /** Nameplate visual tone */
    tone?: "accent" | "ink";
    /** Collapsed height limit (CSS length) */
    maxHeight?: string;
    /** Whether the full content is expanded inline */
    open?: boolean;
    /** Enable the focused BlessModal reader button */
    reader?: boolean;
    /** Reader modal width preset */
    readerSize?: "md" | "lg" | "full";
    /** Custom title for the reader dialog */
    readerTitle?: string;
    /** Force overflow controls visible even before layout measurement */
    alwaysControls?: boolean;
    labels?: Partial<BlessExcerptLabels>;
    headerActions?: Snippet;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/components/BlessExcerpt.css";

  let {
    expression,
    expressionMotion,
    title,
    subtitle,
    code,
    tone = "accent",
    maxHeight = "11rem",
    open = $bindable(false),
    reader = true,
    readerSize = "lg",
    readerTitle,
    alwaysControls = false,
    labels,
    headerActions,
    children,
    class: className = "",
    ...rest
  }: BlessExcerptProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessExcerpt");
  const text = $derived<BlessExcerptLabels>({
    expand: "Expand full",
    collapse: "Collapse",
    openReader: "Open reader",
    closeReader: "Close",
    readerTitle: "Full content",
    ...(pack() as Partial<BlessExcerptLabels>),
    ...labels,
  });

  const uid = $props.id();
  let viewport = $state<HTMLElement | undefined>();
  let overflows = $state(false);
  let readerOpen = $state(false);

  const clamped = $derived(!open && (overflows || alwaysControls));
  const showControls = $derived(alwaysControls || overflows || open);
  const modalHeading = $derived(readerTitle ?? title ?? text.readerTitle);

  function measure() {
    const el = viewport;
    if (!el || open) return;
    overflows = el.scrollHeight > el.clientHeight + 2;
  }

  $effect(() => {
    void maxHeight;
    void open;
    measure();
  });

  $effect(() => {
    const el = viewport;
    if (!el) return;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(measure) : null;
    ro?.observe(el);
    mo?.observe(el, { childList: true, subtree: true, characterData: true });
    measure();
    return () => {
      ro?.disconnect();
      mo?.disconnect();
    };
  });
</script>

<section
  class={[
    "bless-excerpt",
    tone === "ink" ? "bless-excerpt--ink" : "",
    title ? "bless-excerpt--titled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  aria-label={title}
  {...rest}
  {...expressionFrame()}
>
  {#if title}
    <span class="bless-excerpt__name"><span>{title}</span></span>
  {/if}

  {#if subtitle || headerActions}
    <header class="bless-excerpt__head">
      {#if subtitle}
        <span class="bless-excerpt__meta">{subtitle}</span>
      {/if}
      {#if headerActions}
        <div class="bless-excerpt__head-actions">
          {@render headerActions()}
        </div>
      {/if}
    </header>
  {/if}

  <div
    id={`${uid}-body`}
    bind:this={viewport}
    class={["bless-excerpt__viewport", !open ? "bless-excerpt__viewport--clamped" : ""]
      .filter(Boolean)
      .join(" ")}
    style={`--_max-h: ${maxHeight}`}
  >
    {@render children?.()}
    {#if clamped}
      <div class="bless-excerpt__fade" aria-hidden="true"></div>
    {/if}
  </div>

  {#if showControls}
    <footer
      class={["bless-excerpt__footer", open ? "bless-excerpt__footer--sticky" : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <BlessButton
        type="button"
        size="sm"
        variant={open ? "solid" : "outline"}
        color={open ? "accent" : "text"}
        aria-expanded={open}
        aria-controls={`${uid}-body`}
        onclick={() => (open = !open)}
      >
        {open ? text.collapse : text.expand}
      </BlessButton>
      {#if reader}
        <BlessButton type="button" size="sm" variant="outline" onclick={() => (readerOpen = true)}>
          {text.openReader}
        </BlessButton>
      {/if}
    </footer>
  {/if}
</section>

{#if reader && (showControls || readerOpen)}
  <BlessModal bind:open={readerOpen} size={readerSize} title={modalHeading}>
    {#snippet titleSlot()}
      <span class="bless-excerpt__reader-title">
        {#if code}
          <span class="bless-excerpt__reader-code"><span>{code}</span></span>
        {/if}
        <span>{modalHeading}</span>
      </span>
    {/snippet}
    {#if readerOpen}
      <div class="bless-excerpt__reader-body">
        {@render children?.()}
      </div>
    {/if}
    {#snippet footer()}
      <BlessButton
        type="button"
        size="sm"
        variant="solid"
        color="accent"
        onclick={() => (readerOpen = false)}
      >
        {text.closeReader}
      </BlessButton>
    {/snippet}
  </BlessModal>
{/if}
