<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessEpisode {
    id: string;
    number: number;
    title: string;
    /** the length in minutes */
    minutes: number;
    summary?: string;
    image?: string;
    /** how much is watched, 0 to 1 */
    progress?: number;
  }

  export interface BlessEpisodeListLabels {
    title: string;
    play: (n: number, title: string) => string;
    length: (minutes: number) => string;
    left: (minutes: number) => string;
    watched: string;
    playing: string;
  }

  export interface BlessEpisodeListProps extends BlessExpressionOptions {
    episodes: BlessEpisode[];
    /** the id of the episode that plays now */
    current?: string;
    labels?: Partial<BlessEpisodeListLabels>;
    class?: string;
    onplay?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessEpisodeList.css";

  let {
    expression,
    expressionMotion,
    episodes,
    current,
    labels,
    class: className = "",
    onplay,
    ...rest
  }: BlessEpisodeListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEpisodeList");
  const text = $derived<BlessEpisodeListLabels>({
    title: "Episodes",
    play: (n: number, t: string) => `Play episode ${n}: ${t}`,
    length: (m: number) => `${m} min`,
    left: (m: number) => `${m} min left`,
    watched: "Watched",
    playing: "Playing now",
    ...(pack() as Partial<BlessEpisodeListLabels>),
    ...labels,
  });

  // the progress as words: watched near the end, or the minutes left
  function state(e: BlessEpisode): string {
    if (e.id === current) return text.playing;
    const p = e.progress ?? 0;
    if (p >= 0.95) return text.watched;
    if (p > 0) return text.left(Math.max(1, Math.round(e.minutes * (1 - p))));
    return "";
  }
</script>

<section
  class={["bless-episodes", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-episodes__list" role="list">
    {#each episodes as e (e.id)}
      {@const status = state(e)}
      <li
        class={[
          "bless-episodes__item",
          e.id === current ? "is-current" : "",
          (e.progress ?? 0) >= 0.95 ? "is-watched" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={e.id === current ? "true" : undefined}
      >
        <button
          type="button"
          class="bless-episodes__thumb"
          aria-label={text.play(e.number, e.title)}
          onclick={() => onplay?.(e.id)}
        >
          {#if e.image}
            <img src={e.image} alt="" loading="lazy" />
          {/if}
          <span class="bless-episodes__play" aria-hidden="true">▶</span>
          {#if (e.progress ?? 0) > 0}
            <span class="bless-episodes__bar" aria-hidden="true">
              <span style:inline-size={`${Math.min(1, e.progress!) * 100}%`}></span>
            </span>
          {/if}
        </button>
        <div class="bless-episodes__body">
          <h4 class="bless-episodes__title">
            <span class="bless-episodes__num">{e.number}.</span>
            {e.title}
          </h4>
          <p class="bless-episodes__meta">
            {text.length(e.minutes)}{#if status}{" · "}<strong>{status}</strong>{/if}
          </p>
          {#if e.summary}
            <p class="bless-episodes__summary">{e.summary}</p>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
</section>
