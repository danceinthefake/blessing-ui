<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface AnsiSegment {
    text: string;
    cls: string;
  }

  const NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
  const ESC = /\x1b\[([0-9;?]*)([A-Za-z])|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g;

  export function parseAnsi(line: string): AnsiSegment[] {
    const out: AnsiSegment[] = [];
    let fg = "";
    let bold = false;
    let dim = false;
    let underline = false;
    let at = 0;
    const push = (text: string) => {
      if (!text) return;
      const cls = [fg && `bless-ansi--${fg}`, bold && "bless-ansi--bold", dim && "bless-ansi--dim"]
        .concat(underline ? "bless-ansi--underline" : [])
        .filter(Boolean)
        .join(" ");
      const last = out[out.length - 1];
      if (last && last.cls === cls) last.text += text;
      else out.push({ text, cls });
    };
    for (const m of line.matchAll(ESC)) {
      push(line.slice(at, m.index));
      at = m.index! + m[0].length;
      if (m[2] !== "m") continue;
      for (const c of (m[1] || "0").split(";").map(Number)) {
        if (c === 0) [fg, bold, dim, underline] = ["", false, false, false];
        else if (c === 1) bold = true;
        else if (c === 2) dim = true;
        else if (c === 4) underline = true;
        else if (c === 22) bold = dim = false;
        else if (c === 24) underline = false;
        else if (c === 39) fg = "";
        else if (c >= 30 && c <= 37) fg = NAMES[c - 30]!;
        else if (c >= 90 && c <= 97) fg = NAMES[c - 90]!;
      }
    }
    push(line.slice(at));
    return out;
  }

  export const stripAnsi = (line: string) => line.replace(ESC, "");

  export interface BlessLogViewerLabels {
    filter: string;
    follow: string;
    empty: string;
    count: (shown: number, total: number) => string;
  }

  export interface BlessLogViewerProps extends BlessExpressionOptions {
    lines: string[];
    height?: string;
    label?: string;
    follow?: boolean;
    labels?: Partial<BlessLogViewerLabels>;
    class?: string;
    [key: string]: unknown;
  }

  type Row = { n: number; raw: string; plain: string; segs: AnsiSegment[] };
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessVirtualScroller from "./BlessVirtualScroller.svelte";
  import "@blessing-ui/core/styles/components/BlessLogViewer.css";

  let {
    expression,
    expressionMotion,
    lines,
    height = "320px",
    label = "Log",
    follow = $bindable(true),
    labels,
    class: className = "",
    ...rest
  }: BlessLogViewerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLogViewer");
  const text = $derived<BlessLogViewerLabels>({
    filter: "Filter lines",
    follow: "Follow",
    empty: "No lines",
    count: (shown: number, total: number) => `${shown} of ${total} lines`,
    ...(pack() as Partial<BlessLogViewerLabels>),
    ...labels,
  });

  const ROW = 20;
  const uid = $props.id();
  let query = $state("");
  let scroller: BlessVirtualScroller<Row> | undefined;
  let cache: Row[] = [];

  const rows = $derived.by(() => {
    cache = lines.map((raw, i) =>
      cache[i]?.raw === raw
        ? cache[i]!
        : { n: i + 1, raw, plain: stripAnsi(raw), segs: parseAnsi(raw) },
    );
    return cache;
  });

  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return q ? rows.filter((r) => r.plain.toLowerCase().includes(q)) : rows;
  });

  function toEnd() {
    tick().then(() => scroller?.scrollTo(shown.length - 1));
  }

  $effect(() => {
    if (shown.length && follow) toEnd();
  });
</script>

<div class={["bless-log", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-log__bar">
    <input
      bind:value={query}
      type="search"
      class="bless-log__filter"
      aria-label={text.filter}
      placeholder={text.filter}
      aria-controls={uid}
    />
    <span class="bless-log__count" aria-live="polite">
      {query.trim() ? text.count(shown.length, lines.length) : ""}
    </span>
    <button
      type="button"
      class="bless-log__follow"
      aria-pressed={follow}
      onclick={() => (follow = !follow)}
    >
      {text.follow}
    </button>
  </div>
  <BlessVirtualScroller
    bind:this={scroller}
    id={uid}
    items={shown}
    itemHeight={ROW}
    {height}
    {label}
    rowKey={(r) => r.n}
    class="bless-log__lines"
  >
    {#snippet children({ item })}
      <span class="bless-log__n">{item.n}</span>
      <span class="bless-log__text">
        {#each item.segs as s, i (i)}
          <span class={s.cls || undefined}>{s.text}</span>
        {/each}
      </span>
    {/snippet}
  </BlessVirtualScroller>
  {#if !shown.length}
    <p class="bless-log__empty">{text.empty}</p>
  {/if}
</div>
