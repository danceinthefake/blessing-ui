<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCodeFile {
    name: string;
    code: string;
    lang?: string;
  }

  export interface BlessCodeLine {
    n: number;
    text: string;
    hl: boolean;
  }

  export interface BlessCodeBlockLabels {
    copyFailed?: string;
    selectCode?: string;
    copy: string;
    copied: string;
    copiedLive: string;
  }

  export interface BlessCodeBlockProps extends BlessExpressionOptions {
    code?: string;
    lang?: string;
    filename?: string;
    /** several files as tabs; wins over `code` */
    files?: BlessCodeFile[];
    /** lines to mark, e.g. `"2,4-6"` or `[2, 4, 5, 6]` (1-based) */
    lines?: string | number[];
    lineNumbers?: boolean;
    copy?: boolean;
    /** wrap long lines instead of scrolling sideways */
    wrap?: boolean;
    label?: string;
    labels?: Partial<BlessCodeBlockLabels>;
    active?: number;
    class?: string;
    oncopy?: (code: string) => void;
    /** custom code renderer replacing the default `<pre>` lines */
    renderCode?: Snippet<[{ code: string; lang: string | undefined; lines: BlessCodeLine[] }]>;
    children?: Snippet<[{ code: string; lang: string | undefined; lines: BlessCodeLine[] }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useCopy } from "../internal/copy.svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/code-copy.css";
  import "@blessing-ui/core/styles/components/BlessCodeBlock.css";

  let {
    expression,
    expressionMotion,
    code,
    lang: langProp,
    filename,
    files,
    lines,
    lineNumbers = false,
    copy = true,
    wrap = false,
    label = "Code",
    labels,
    active = $bindable(0),
    class: className = "",
    oncopy,
    renderCode,
    children,
    ...rest
  }: BlessCodeBlockProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCodeBlock");
  const text = $derived<BlessCodeBlockLabels>({
    copyFailed: "Copy failed. Select the code, then copy it on your device.",
    selectCode: "Select code",
    copy: "Copy",
    copied: "Copied",
    copiedLive: "Copied to clipboard",
    ...(pack() as Partial<BlessCodeBlockLabels>),
    ...labels,
  });

  const id = $props.id();
  const file = $derived.by<BlessCodeFile>(() => {
    const f = files?.length ? files[Math.min(active, files.length - 1)] : undefined;
    return f ?? { name: filename ?? "", code: code ?? "", lang: langProp };
  });
  const lang = $derived(file.lang ?? langProp);

  const marked = $derived.by(() => {
    const set = new Set<number>();
    if (Array.isArray(lines)) {
      lines.forEach((n) => set.add(n));
    } else {
      for (const part of (lines ?? "").split(",")) {
        const [a, b] = part.split("-").map((s) => parseInt(s, 10));
        if (a) for (let n = a; n <= (b ?? a); n++) set.add(n);
      }
    }
    return set;
  });

  const rows = $derived<BlessCodeLine[]>(
    file.code
      .replace(/\n$/, "")
      .split("\n")
      .map((lineText, i) => ({ n: i + 1, text: lineText, hl: marked.has(i + 1) })),
  );

  const customCode = $derived(renderCode ?? children);

  // --- tabs: one tab stop, arrows move and select ---
  let tabs = $state<HTMLElement | undefined>();

  function onTabKey(e: KeyboardEvent) {
    const n = files?.length ?? 0;
    if (!n) return;
    const k = logicalKey(e);
    const to =
      k === "ArrowRight"
        ? active + 1
        : k === "ArrowLeft"
          ? active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : null;
    if (to == null) return;
    e.preventDefault();
    const next = (to + n) % n;
    active = next;
    tick().then(() => tabs?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus());
  }

  // --- copy ---
  const clipboard = useCopy(() => [active, file.code, copy]);
  const copied = $derived(clipboard.copied);
  let manual = $state<HTMLTextAreaElement>();

  async function doCopy() {
    if (manual) {
      manual.focus();
      manual.select();
      return;
    }
    const payload = file.code;
    if (await clipboard.write(payload)) oncopy?.(payload);
  }
</script>

<figure
  class={["bless-code", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if files?.length || filename || lang || copy}
    <figcaption class="bless-code__head">
      {#if files?.length}
        <div bind:this={tabs} class="bless-code__tabs" role="tablist" aria-label={label}>
          {#each files as f, i (f.name)}
            <button
              id="{id}-t{i}"
              type="button"
              role="tab"
              class="bless-code__tab"
              aria-selected={i === active}
              aria-controls="{id}-p"
              tabindex={i === active ? 0 : -1}
              onclick={() => {
                active = i;
              }}
              onkeydown={onTabKey}
            >
              {f.name}
            </button>
          {/each}
        </div>
      {:else if filename}
        <span class="bless-code__name">{filename}</span>
      {/if}
      <span class="bless-code__spacer"></span>
      {#if lang}
        <span class="bless-code__lang">{lang}</span>
      {/if}
      {#if copy}
        <button type="button" class="bless-code__copy" onclick={doCopy}>
          {clipboard.failed ? text.selectCode : copied ? text.copied : text.copy}
        </button>
      {/if}
    </figcaption>
  {/if}
  {#if copy && clipboard.failed}
    <label>
      <span role="alert">{text.copyFailed}</span>
      <textarea bind:this={manual} readonly value={file.code}></textarea>
    </label>
  {/if}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    id="{id}-p"
    class="bless-code__scroll"
    tabindex="0"
    role={files?.length ? "tabpanel" : "region"}
    aria-labelledby={files?.length ? `${id}-t${active}` : undefined}
    aria-label={files?.length ? undefined : file.name || label}
  >
    {#if customCode}
      {@render customCode({ code: file.code, lang, lines: rows })}
    {:else}
      <pre
        class={["bless-code__pre", wrap ? "bless-code__pre--wrap" : ""]
          .filter(Boolean)
          .join(" ")}><code
          >{#each rows as r (r.n)}<span
              class={["bless-code__line", r.hl ? "bless-code__line--hl" : ""]
                .filter(Boolean)
                .join(" ")}
              >{#if lineNumbers}<span class="bless-code__no" aria-hidden="true">{r.n}</span
                >{/if}{r.text}{"\n"}</span
            >{/each}</code
        ></pre>
    {/if}
  </div>
  <span class="bless-code__live bless-sr" aria-live="polite">{copied ? text.copiedLive : ""}</span>
</figure>
