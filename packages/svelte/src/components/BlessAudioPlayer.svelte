<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTrack {
    src: string;
    title: string;
    artist?: string;
  }

  export interface BlessAudioPlayerLabels {
    play: string;
    seek: string;
    time: (now: string, total: string) => string;
  }

  export interface BlessAudioPlayerProps extends BlessExpressionOptions {
    tracks: BlessTrack[];
    color?: "text" | "accent" | "danger";
    /** index of the current track */
    value?: number;
    /** whether it plays; write it to start or stop, for example from an episode list */
    playing?: boolean;
    /** the time in the current track, in seconds; write it to seek, for example from chapters */
    time?: number;
    labels?: Partial<BlessAudioPlayerLabels>;
    class?: string;
    onplay?: (track: BlessTrack) => void;
    onpause?: (track: BlessTrack) => void;
    onended?: (track: BlessTrack) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessSkew from "./BlessSkew.svelte";
  import "@blessing-ui/core/styles/components/BlessAudioPlayer.css";

  let {
    expression,
    expressionMotion,
    tracks,
    color = "accent",
    value = $bindable(0),
    playing = $bindable(false),
    time = $bindable(0),
    labels,
    class: className = "",
    onplay,
    onpause,
    onended,
    ...rest
  }: BlessAudioPlayerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAudioPlayer");
  const text = $derived<BlessAudioPlayerLabels>({
    play: "Play",
    seek: "Seek",
    time: (now: string, total: string) => `${now} of ${total}`,
    ...(pack() as Partial<BlessAudioPlayerLabels>),
    ...labels,
  });

  let audio = $state<HTMLAudioElement | undefined>();
  let duration = $state(0);
  const current = $derived(tracks[value]);
  const progress = $derived(duration ? (time / duration) * 100 : 0);

  // a time from outside is a seek. Before the metadata loads, the browser drops a seek, so keep it
  let pending: number | null = null;
  let prevSrc: string | undefined;
  let prevTime: number | undefined;
  let sourceInitialized = false;

  function fmt(s: number): string {
    if (!Number.isFinite(s)) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  }

  function toggle() {
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => (playing = false));
    else audio.pause();
  }

  function select(i: number) {
    if (i === value) {
      toggle();
      return;
    }
    value = i;
    playing = true;
  }

  // seeking is a native range over the bar, so the keyboard can seek too (arrows, Home / End)
  function seek(e: Event) {
    if (audio && duration) audio.currentTime = Number((e.currentTarget as HTMLInputElement).value);
  }

  function handlePlay() {
    playing = true;
    if (current) onplay?.(current);
  }

  function handlePause() {
    playing = false;
    if (current) onpause?.(current);
  }

  function handleEnded() {
    if (current) onended?.(current);
    if (value < tracks.length - 1) {
      value += 1;
      playing = true;
    } else {
      playing = false;
    }
  }

  function onTime() {
    if (pending === null && audio) time = audio.currentTime;
  }

  function onDurationChange() {
    if (audio) duration = audio.duration;
  }

  function onMeta() {
    if (pending !== null && audio) audio.currentTime = pending;
    pending = null;
  }

  // one effect sees the source and the time together: with a new source, a new time is where the
  // parent wants it to start, and an unchanged time means "from 0"
  $effect(() => {
    const src = current?.src;
    const t = time;
    const a = audio;
    if (!a) return;
    if (!sourceInitialized) {
      sourceInitialized = true;
      prevSrc = src;
      prevTime = t;
      return;
    }
    const oldSrc = prevSrc;
    const oldT = prevTime;
    prevSrc = src;
    prevTime = t;
    if (src !== oldSrc) {
      duration = 0;
      pending = t !== oldT ? t : 0;
      if (pending === 0) time = 0;
      a.load();
      if (untrack(() => playing)) a.play().catch(() => (playing = false));
    } else if (a.readyState < 1) {
      pending = t;
    } else if (Math.abs(a.currentTime - t) > 0.5) {
      a.currentTime = t;
    }
  });

  $effect(() => {
    const p = playing;
    const a = audio;
    if (!a) return;
    if (p && a.paused) a.play().catch(() => (playing = false));
    else if (!p && !a.paused) a.pause();
  });

  $effect(() => {
    const a = audio;
    return () => {
      a?.pause();
    };
  });
</script>

<div
  class={["bless-audio", `bless-audio--${color}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <audio
    bind:this={audio}
    src={current?.src}
    preload="metadata"
    onplay={handlePlay}
    onpause={handlePause}
    ontimeupdate={onTime}
    ondurationchange={onDurationChange}
    onloadedmetadata={onMeta}
    onended={handleEnded}
  ></audio>

  {#if current}
    <div class="bless-audio__now">
      <BlessSkew
        as="button"
        color={playing ? color : "text"}
        type="button"
        class="bless-audio__toggle"
        aria-label={text.play}
        aria-pressed={playing}
        onclick={toggle}
      >
        <BlessIcon name={playing ? "pause" : "play"} size="sm" />
      </BlessSkew>
      <div class="bless-audio__meta">
        <span class="bless-audio__title">{current.title}</span>
        {#if current.artist}
          <span class="bless-audio__artist">{current.artist}</span>
        {/if}
      </div>
      <span class="bless-audio__time">{fmt(time)} / {fmt(duration)}</span>
      <div class="bless-audio__bar">
        <div class="bless-audio__fill" style={`width:${progress}%`}></div>
        <input
          type="range"
          class="bless-audio__seek"
          min="0"
          max={duration || 0}
          step="1"
          value={time}
          disabled={!duration}
          aria-label={text.seek}
          aria-valuetext={text.time(fmt(time), fmt(duration))}
          oninput={seek}
        />
      </div>
    </div>
  {/if}

  {#if tracks.length > 1}
    <ol role="list" class="bless-audio__list">
      {#each tracks as t, i (t.src)}
        <li>
          <button
            type="button"
            class={["bless-audio__track", i === value ? "bless-audio__track--current" : ""]
              .filter(Boolean)
              .join(" ")}
            aria-current={i === value ? "true" : undefined}
            onclick={() => select(i)}
          >
            <span class="bless-audio__num">{String(i + 1).padStart(2, "0")}</span>
            <span class="bless-audio__track-title">{t.title}</span>
            {#if i === value && playing}
              <span class="bless-audio__eq" aria-hidden="true"><i></i><i></i><i></i></span>
            {/if}
          </button>
        </li>
      {/each}
    </ol>
  {/if}
</div>
