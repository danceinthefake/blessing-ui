<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLyricLine {
    /** when the line starts, in seconds */
    time: number;
    text: string;
  }

  export interface BlessLyricsLabels {
    title: string;
    seek: (time: string) => string;
  }

  export interface BlessLyricsProps extends BlessExpressionOptions {
    lines: BlessLyricLine[];
    /** the place of the song now, in seconds */
    position: number;
    labels?: Partial<BlessLyricsLabels>;
    class?: string;
    onseek?: (time: number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessLyrics.css";

  let {
    expression,
    expressionMotion,
    lines,
    position,
    labels,
    class: className = "",
    onseek,
    ...rest
  }: BlessLyricsProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLyrics");
  const text = $derived<BlessLyricsLabels>({
    title: "Lyrics",
    seek: (t: string) => `Play from ${t}`,
    ...(pack() as Partial<BlessLyricsLabels>),
    ...labels,
  });

  // the last line that has started
  const current = $derived.by(() => {
    let at = -1;
    lines.forEach((l, i) => {
      if (l.time <= position) at = i;
    });
    return at;
  });

  function clock(s: number) {
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  }

  let box = $state<HTMLElement | undefined>();
  let prevCurrent: number | undefined;

  // keep the current line in the middle of the box; only the box scrolls, not the page
  $effect(() => {
    const cur = current;
    if (prevCurrent === undefined) {
      prevCurrent = cur;
      return;
    }
    if (cur === prevCurrent) return;
    prevCurrent = cur;
    tick().then(() => {
      const el = box?.querySelector<HTMLElement>(".is-current");
      if (!box || !el) return;
      const top = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
      const still =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollTo({ top, behavior: still ? "auto" : "smooth" });
    });
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  bind:this={box}
  class={["bless-lyrics", className].filter(Boolean).join(" ")}
  role="region"
  aria-label={text.title}
  tabindex={0}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-lyrics__list" role="list">
    {#each lines as l, i (i)}
      <li>
        <button
          type="button"
          class={[
            "bless-lyrics__line",
            i === current ? "is-current" : "",
            i < current ? "is-past" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-current={i === current ? "true" : undefined}
          title={text.seek(clock(l.time))}
          onclick={() => onseek?.(l.time)}
        >
          {l.text}
        </button>
      </li>
    {/each}
  </ol>
</div>
