<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessChapter {
    /** the start, in seconds */
    start: number;
    title: string;
  }

  export interface BlessChapterListLabels {
    title: string;
    length: (minutes: number) => string;
  }

  export interface BlessChapterListProps extends BlessExpressionOptions {
    chapters: BlessChapter[];
    /** the time of the media now, in seconds */
    time?: number;
    /** the length of the media, in seconds; it gives the last chapter its length */
    duration?: number;
    labels?: Partial<BlessChapterListLabels>;
    class?: string;
    onseek?: (seconds: number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { clockText, currentIndex } from "@blessing-ui/core/helpers/media";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessChapterList.css";

  let {
    expression,
    expressionMotion,
    chapters,
    time = 0,
    duration,
    labels,
    class: className = "",
    onseek,
    ...rest
  }: BlessChapterListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessChapterList");
  const text = $derived<BlessChapterListLabels>({
    title: "Chapters",
    length: (m: number) => (m < 1 ? "< 1 min" : `${m} min`),
    ...(pack() as Partial<BlessChapterListLabels>),
    ...labels,
  });

  const rows = $derived(
    chapters.map((c, i) => {
      const end = chapters[i + 1]?.start ?? duration;
      return {
        ...c,
        end,
        minutes: end === undefined ? undefined : Math.round((end - c.start) / 60),
      };
    }),
  );

  const current = $derived(currentIndex(chapters, time));

  // how far the media is inside the current chapter, 0 to 1
  const progress = $derived.by(() => {
    const r = rows[current];
    return r?.end ? Math.min(1, (time - r.start) / (r.end - r.start || 1)) : 0;
  });

  function when(c: { start: number; minutes?: number }): string {
    return c.minutes === undefined
      ? clockText(c.start)
      : `${clockText(c.start)} · ${text.length(c.minutes)}`;
  }
</script>

<nav
  class={["bless-chapters", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-chapters__list">
    {#each rows as c, i (c.start)}
      <li>
        <button
          type="button"
          class={["bless-chapters__item", i === current ? "is-current" : ""]
            .filter(Boolean)
            .join(" ")}
          aria-current={i === current ? "true" : undefined}
          onclick={() => onseek?.(c.start)}
        >
          <span class="bless-chapters__num" aria-hidden="true">{i + 1}</span>
          <span class="bless-chapters__title">{c.title}</span>
          <span class="bless-chapters__time">{when(c)}</span>
          {#if i === current}
            <span
              class="bless-chapters__progress"
              style={`inline-size:${progress * 100}%`}
              aria-hidden="true"
            ></span>
          {/if}
        </button>
      </li>
    {/each}
  </ol>
</nav>
