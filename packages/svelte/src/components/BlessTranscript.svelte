<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCue {
    /** the start, in seconds */
    start: number;
    /** the end, in seconds; default: the start of the next line */
    end?: number;
    text: string;
    speaker?: string;
  }

  export interface BlessTranscriptLabels {
    title: string;
    seek: (time: string) => string;
  }

  export interface BlessTranscriptProps extends BlessExpressionOptions {
    cues: BlessCue[];
    /** the time of the media now, in seconds */
    time?: number;
    /** keep the current line in view while the media plays */
    follow?: boolean;
    labels?: Partial<BlessTranscriptLabels>;
    class?: string;
    onseek?: (seconds: number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { clockText, currentIndex } from "@blessing-ui/core/helpers/media";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessTranscript.css";

  let {
    expression,
    expressionMotion,
    cues,
    time = 0,
    follow = true,
    labels,
    class: className = "",
    onseek,
    ...rest
  }: BlessTranscriptProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTranscript");
  const text = $derived<BlessTranscriptLabels>({
    title: "Transcript",
    seek: (t: string) => `Play from ${t}`,
    ...(pack() as Partial<BlessTranscriptLabels>),
    ...labels,
  });

  const current = $derived(currentIndex(cues, time));
  let box = $state<HTMLElement | undefined>();
  let prevCurrent: number | undefined;

  $effect(() => {
    const i = current;
    const shouldFollow = follow;
    const el = box;
    const changed = prevCurrent !== undefined && prevCurrent !== i;
    prevCurrent = i;
    if (!changed || !shouldFollow || i < 0 || !el) return;
    tick().then(() => {
      const row = el.querySelector<HTMLElement>(`[data-cue="${i}"]`);
      if (!row) return;
      // scroll the box only, never the page
      const top = row.offsetTop - el.clientHeight / 2 + row.offsetHeight / 2;
      el.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
    });
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  bind:this={box}
  class={["bless-transcript", className].filter(Boolean).join(" ")}
  role="region"
  aria-label={text.title}
  tabindex="0"
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-transcript__list">
    {#each cues as c, i (i)}
      <li
        data-cue={i}
        class={[
          "bless-transcript__cue",
          i === current ? "is-current" : "",
          current >= 0 && i < current ? "is-past" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={i === current ? "time" : undefined}
      >
        {#if c.speaker && c.speaker !== cues[i - 1]?.speaker}
          <p class="bless-transcript__speaker">{c.speaker}</p>
        {/if}
        <div class="bless-transcript__line">
          <button
            type="button"
            class="bless-transcript__time"
            aria-label={text.seek(clockText(c.start))}
            onclick={() => onseek?.(c.start)}
          >
            {clockText(c.start)}
          </button>
          <span class="bless-transcript__text">{c.text}</span>
        </div>
      </li>
    {/each}
  </ol>
</div>
