<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAudioRecorderLabels {
    record: string;
    pause: string;
    resume: string;
    stop: string;
    again: string;
    recording: string;
    paused: string;
    done: string;
    unavailable: string;
  }

  export interface BlessAudioRecorderProps extends BlessExpressionOptions {
    /** stop by itself after this many seconds */
    maxDuration?: number;
    /** a type for MediaRecorder, for example `audio/webm`; used when the browser supports it */
    mimeType?: string;
    /** level bars drawn while recording */
    bars?: number;
    labels?: Partial<BlessAudioRecorderLabels>;
    class?: string;
    /** the recording, when it stops */
    onrecord?: (audio: Blob) => void;
    /** no microphone, no permission, or no MediaRecorder */
    onerror?: (error: unknown) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { micLevel } from "@blessing-ui/core/utils/micLevel";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessAudioRecorder.css";

  type RecorderState = "idle" | "recording" | "paused" | "done" | "unavailable";

  let {
    expression,
    expressionMotion,
    maxDuration,
    mimeType,
    bars = 40,
    labels,
    class: className = "",
    onrecord,
    onerror,
    ...rest
  }: BlessAudioRecorderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAudioRecorder");
  const text = $derived<BlessAudioRecorderLabels>({
    record: "Record",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    again: "Record again",
    recording: "Recording",
    paused: "Paused",
    done: "Recorded",
    unavailable: "The microphone is not available",
    ...(pack() as Partial<BlessAudioRecorderLabels>),
    ...labels,
  });

  let phase = $state<RecorderState>("idle");
  let ms = $state(0);
  let levels = $state<number[]>([]);
  let url = $state<string | undefined>(undefined);

  let stream: MediaStream | undefined;
  let rec: MediaRecorder | undefined;
  let stopMeter = () => {};
  let timer: ReturnType<typeof setInterval> | undefined;
  let last = 0;

  const clock = $derived.by(() => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  });

  const status = $derived.by(() => {
    if (phase === "recording") return text.recording;
    if (phase === "paused") return text.paused;
    if (phase === "done") return `${text.done} ${clock}`;
    if (phase === "unavailable") return text.unavailable;
    return "";
  });

  function release() {
    clearInterval(timer);
    stopMeter();
    stream?.getTracks().forEach((t) => t.stop());
    stream = undefined;
  }

  // draw the loudness of the last moment as a bar, while recording
  function meter(s: MediaStream) {
    stopMeter = micLevel(s, (l) => {
      if (phase === "recording") levels = [...levels, l].slice(-bars);
    });
  }

  async function start() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const type = mimeType && MediaRecorder.isTypeSupported?.(mimeType) ? mimeType : undefined;
      rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    } catch (e) {
      release();
      phase = "unavailable";
      onerror?.(e);
      return;
    }
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: rec?.mimeType || chunks[0]?.type });
      url = URL.createObjectURL(blob);
      phase = "done";
      onrecord?.(blob);
    };
    levels = [];
    ms = 0;
    rec.start();
    phase = "recording";
    meter(stream);
    last = Date.now();
    timer = setInterval(() => {
      const now = Date.now();
      if (phase === "recording") ms += now - last;
      last = now;
      if (maxDuration && ms >= maxDuration * 1000) stop();
    }, 200);
  }

  function pause() {
    rec?.pause();
    phase = "paused";
  }

  function resume() {
    rec?.resume();
    last = Date.now();
    phase = "recording";
  }

  function stop() {
    release();
    rec?.stop();
  }

  function again() {
    if (url) URL.revokeObjectURL(url);
    url = undefined;
    void start();
  }

  $effect(() => {
    return () => {
      if (rec && rec.state !== "inactive") {
        rec.onstop = null;
        rec.stop();
      }
      release();
      if (url) URL.revokeObjectURL(url);
    };
  });
</script>

<div
  class={["bless-rec", `bless-rec--${phase}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-rec__controls">
    {#if phase === "idle" || phase === "unavailable"}
      <BlessButton onclick={start}>
        <span class="bless-rec__dot" aria-hidden="true"></span>{text.record}
      </BlessButton>
    {:else if phase === "recording" || phase === "paused"}
      {#if phase === "recording"}
        <BlessButton variant="outline" onclick={pause}>{text.pause}</BlessButton>
      {:else}
        <BlessButton variant="outline" onclick={resume}>{text.resume}</BlessButton>
      {/if}
      <BlessButton onclick={stop}>{text.stop}</BlessButton>
    {:else}
      <BlessButton variant="outline" onclick={again}>{text.again}</BlessButton>
    {/if}
    {#if phase !== "idle" && phase !== "unavailable"}
      <span class="bless-rec__clock">{clock}</span>
    {/if}
  </div>
  {#if phase === "recording" || phase === "paused"}
    <div class="bless-rec__levels" aria-hidden="true">
      {#each levels as l, i (i)}
        <span class="bless-rec__bar" style={`block-size:${Math.max(6, l * 100)}%`}></span>
      {/each}
    </div>
  {/if}
  {#if url}
    <audio class="bless-rec__audio" src={url} controls></audio>
  {/if}
  <p class="bless-rec__status" role="status">{status}</p>
</div>
