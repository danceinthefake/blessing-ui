<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMiniPlayerLabels {
    title: string;
    play: string;
    pause: string;
    previous: string;
    next: string;
    open: string;
    position: string;
    time: (now: string, total: string) => string;
  }

  export interface BlessMiniPlayerProps extends BlessExpressionOptions {
    title: string;
    artist?: string;
    image?: string;
    duration: number;
    docked?: boolean;
    playing?: boolean;
    position?: number;
    labels?: Partial<BlessMiniPlayerLabels>;
    class?: string;
    onprevious?: () => void;
    onnext?: () => void;
    onopen?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessMiniPlayer.css";

  let {
    expression,
    expressionMotion,
    title,
    artist,
    image,
    duration,
    docked = false,
    playing = $bindable(false),
    position = $bindable(0),
    labels,
    class: className = "",
    onprevious,
    onnext,
    onopen,
    ...rest
  }: BlessMiniPlayerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMiniPlayer");
  const text = $derived<BlessMiniPlayerLabels>({
    title: "Player",
    play: "Play",
    pause: "Pause",
    previous: "Previous",
    next: "Next",
    open: "Open the full player",
    position: "Position",
    time: (n: string, t: string) => `${n} of ${t}`,
    ...(pack() as Partial<BlessMiniPlayerLabels>),
    ...labels,
  });

  function clock(s: number) {
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  }

  const share = $derived(duration ? (position / duration) * 100 : 0);
</script>

<section
  class={["bless-mini", docked ? "is-docked" : "", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <input
    class="bless-mini__seek"
    type="range"
    min={0}
    max={duration}
    step={1}
    value={position}
    aria-label={text.position}
    aria-valuetext={text.time(clock(position), clock(duration))}
    style={`--_at: ${share}%`}
    oninput={(e) => (position = (e.currentTarget as HTMLInputElement).valueAsNumber)}
  />
  <div class="bless-mini__row">
    <button type="button" class="bless-mini__track" onclick={() => onopen?.()}>
      <span class="bless-sr">{text.open}: </span>
      <span class="bless-mini__art">
        {#if image}<img src={image} alt="" />{/if}
      </span>
      <span class="bless-mini__text">
        <span class="bless-mini__title">{title}</span>
        {#if artist}
          <span class="bless-mini__artist">{artist}</span>
        {/if}
      </span>
    </button>
    <span class="bless-mini__time" aria-hidden="true">{clock(position)} / {clock(duration)}</span>
    <div class="bless-mini__controls">
      <button type="button" aria-label={text.previous} onclick={() => onprevious?.()}>
        <BlessIcon name="skip-back" size="sm" />
      </button>
      <button
        type="button"
        class="is-main"
        aria-label={playing ? text.pause : text.play}
        onclick={() => (playing = !playing)}
      >
        <BlessIcon name={playing ? "pause" : "play"} size="sm" />
      </button>
      <button type="button" aria-label={text.next} onclick={() => onnext?.()}>
        <BlessIcon name="skip-forward" size="sm" />
      </button>
    </div>
  </div>
</section>
