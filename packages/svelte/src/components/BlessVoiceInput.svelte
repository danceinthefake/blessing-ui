<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVoiceInputLabels {
    start: string;
    stop: string;
    listening: string;
    stopped: string;
    unsupported: string;
    denied: string;
  }

  export interface BlessVoiceInputProps extends BlessExpressionOptions {
    /** the text: each finished phrase is added at the end */
    value?: string;
    /** the language of the speech, for example `id-ID`; default: the language of the page */
    lang?: string;
    /** keep listening after a pause, until the reader stops it */
    continuous?: boolean;
    disabled?: boolean;
    labels?: Partial<BlessVoiceInputLabels>;
    class?: string;
    onresult?: (text: string) => void;
    onerror?: (error: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { micLevel } from "@blessing-ui/core/utils/micLevel";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessVoiceInput.css";

  // the Web Speech API has no types in the DOM library yet: this is the part the component uses
  interface Recognition {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    start(): void;
    stop(): void;
    onresult:
      | ((e: {
          resultIndex: number;
          results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
        }) => void)
      | null;
    onerror: ((e: { error: string }) => void) | null;
    onend: (() => void) | null;
  }

  type VoiceState = "idle" | "listening" | "unsupported" | "denied";

  let {
    expression,
    expressionMotion,
    value = $bindable(""),
    lang,
    continuous = true,
    disabled = false,
    labels,
    class: className = "",
    onresult,
    onerror,
    ...rest
  }: BlessVoiceInputProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessVoiceInput");
  const text = $derived<BlessVoiceInputLabels>({
    start: "Start dictation",
    stop: "Stop dictation",
    listening: "Listening…",
    stopped: "Dictation stopped",
    unsupported: "Speech to text is not available in this browser",
    denied: "The microphone is not allowed",
    ...(pack() as Partial<BlessVoiceInputLabels>),
    ...labels,
  });

  let phase = $state<VoiceState>("idle");
  let interim = $state("");
  let level = $state(0);
  let status = $state("");

  let rec: Recognition | undefined;
  let stream: MediaStream | undefined;
  let stopMeter = () => {};

  function toggle() {
    if (phase === "listening") rec?.stop();
    else void start();
  }

  function release() {
    stopMeter();
    stopMeter = () => {};
    stream?.getTracks().forEach((t) => t.stop());
    stream = undefined;
    level = 0;
    interim = "";
  }

  async function start() {
    const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      phase = "unsupported";
      return;
    }
    rec = new Ctor();
    rec.lang = lang ?? (document.documentElement.lang || "en-US");
    rec.continuous = continuous;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]!;
        const t = r[0].transcript.trim();
        if (!r.isFinal) live += r[0].transcript;
        else if (t) {
          value = value ? `${value.replace(/\s+$/, "")} ${t}` : t;
          onresult?.(t);
        }
      }
      interim = live.trim();
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") phase = "denied";
      onerror?.(e.error);
    };
    rec.onend = () => {
      release();
      if (phase === "listening") phase = "idle";
      status = phase === "denied" ? text.denied : text.stopped;
    };
    rec.start();
    phase = "listening";
    status = text.listening;
    // the meter is a bonus: dictation still works if this second request fails
    try {
      stream = await navigator.mediaDevices?.getUserMedia({ audio: true });
      if (stream && phase === "listening") stopMeter = micLevel(stream, (l) => (level = l));
      else release();
    } catch {
      /* no meter */
    }
  }

  // the browser support is read after mount, so the server and the first client render agree
  $effect(() => {
    const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
    if (!(w.SpeechRecognition ?? w.webkitSpeechRecognition)) phase = "unsupported";
    return () => {
      if (rec) rec.onend = null;
      rec?.stop();
      release();
    };
  });
</script>

<span
  class={["bless-voice", `is-${phase}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <button
    type="button"
    class="bless-voice__button"
    aria-pressed={phase === "listening"}
    aria-label={phase === "listening" ? text.stop : text.start}
    title={phase === "unsupported"
      ? text.unsupported
      : phase === "listening"
        ? text.stop
        : text.start}
    disabled={disabled || phase === "unsupported"}
    style={`--_level:${level}`}
    onclick={toggle}
  >
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <rect x="5.5" y="1.5" width="5" height="8" rx="2.5" />
      <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2" />
    </svg>
  </button>
  {#if interim}
    <span class="bless-voice__interim" aria-hidden="true">{interim}</span>
  {:else if phase === "unsupported" || phase === "denied"}
    <span class="bless-voice__note">
      {phase === "denied" ? text.denied : text.unsupported}
    </span>
  {/if}
  <span class="bless-sr" role="status">{status}</span>
</span>
