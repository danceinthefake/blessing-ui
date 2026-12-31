<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessArtifactPanelLabels {
    panel: string;
    version: (n: number, total: number) => string;
    older: string;
    newer: string;
    copy: string;
    copyFailed?: string;
    copied: string;
    download: string;
    close: string;
    writing: string;
  }

  export interface BlessArtifactPanelProps extends BlessExpressionOptions {
    title: string;
    /** each version of the document, oldest first */
    versions: string[];
    /** a code language shows the text as code; leave it out for a plain document */
    lang?: string;
    /** the name of the file for the download */
    filename?: string;
    /** the model writes the last version now */
    writing?: boolean;
    /** the index of the version in view; the newest by default */
    version?: number;
    labels?: Partial<BlessArtifactPanelLabels>;
    class?: string;
    onclose?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useCopy } from "../internal/copy.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessCodeBlock from "./BlessCodeBlock.svelte";
  import "@blessing-ui/core/styles/components/BlessArtifactPanel.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    title,
    versions,
    lang,
    filename = "document.txt",
    writing = false,
    version = $bindable<number | undefined>(),
    labels,
    class: className = "",
    onclose,
    ...rest
  }: BlessArtifactPanelProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessArtifactPanel");
  const text = $derived<BlessArtifactPanelLabels>({
    panel: "Document",
    version: (n: number, t: number) => `Version ${n} of ${t}`,
    older: "Older version",
    newer: "Newer version",
    copy: "Copy",
    copyFailed: "Copy failed. Try again.",
    copied: "Copied",
    download: "Download",
    close: "Close the panel",
    writing: "Writing…",
    ...(pack() as Partial<BlessArtifactPanelLabels>),
    ...labels,
  });

  const at = $derived(Math.min(versions.length - 1, Math.max(0, version ?? versions.length - 1)));
  const body = $derived(versions[at] ?? "");
  const clipboard = useCopy(() => [at, body]);
  const said = $derived(clipboard.copied ? text.copied : "");

  function download() {
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
</script>

<aside
  class={["bless-artifact", className].filter(Boolean).join(" ")}
  aria-label={`${text.panel}: ${title}`}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-artifact__head">
    <span class="bless-artifact__title">{title}</span>
    <button
      type="button"
      class="bless-artifact__icon"
      aria-label={text.close}
      onclick={() => onclose?.()}
    >
      ✕
    </button>
  </header>
  <div class="bless-artifact__bar">
    <span class="bless-artifact__versions">
      <button
        type="button"
        class="bless-artifact__icon"
        aria-label={text.older}
        disabled={at === 0}
        onclick={() => (version = at - 1)}
      >
        ‹
      </button>
      <span>{text.version(at + 1, versions.length)}</span>
      <button
        type="button"
        class="bless-artifact__icon"
        aria-label={text.newer}
        disabled={at >= versions.length - 1}
        onclick={() => (version = at + 1)}
      >
        ›
      </button>
    </span>
    {#if writing && at === versions.length - 1}
      <span class="bless-artifact__writing">{text.writing}</span>
    {/if}
    <span class="bless-artifact__actions">
      <button type="button" onclick={() => clipboard.write(body)}>{said || text.copy}</button>
      <button type="button" disabled={writing} onclick={download}>{text.download}</button>
    </span>
    <span class="bless-sr" role="status">{said}</span>
    {#if clipboard.failed}
      <span role="alert">{text.copyFailed}</span>
    {/if}
  </div>
  <div class="bless-artifact__body" aria-busy={writing || undefined}>
    {#if lang}
      <BlessCodeBlock code={body} {lang} label={title} />
    {:else}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
      <div class="bless-artifact__text" role="region" aria-label={title} tabindex="0">{body}</div>
    {/if}
  </div>
</aside>
