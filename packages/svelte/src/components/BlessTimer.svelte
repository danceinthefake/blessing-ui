<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTimerPhase {
    label: string;
    seconds: number;
  }

  export interface BlessTimerLabels {
    start: string;
    resume: string;
    pause: string;
    reset: string;
    finished: string;
    round: (round: number, rounds: number) => string;
  }

  export interface BlessTimerProps extends BlessExpressionOptions {
    /** `countdown` from `duration`, `stopwatch` up from 0, `interval` through `phases` */
    mode?: "countdown" | "stopwatch" | "interval";
    /** seconds, for a countdown */
    duration?: number;
    /** for `interval`: e.g. `[{ label: "Work", seconds: 25 }, { label: "Rest", seconds: 5 }]` */
    phases?: BlessTimerPhase[];
    /** how many times the phases repeat */
    rounds?: number;
    autostart?: boolean;
    /** show Start / Pause / Reset */
    controls?: boolean;
    label?: string;
    /** button text and the wording said when a phase changes or the time is up */
    labels?: Partial<BlessTimerLabels>;
    running?: boolean;
    onfinish?: () => void;
    onphase?: (phase: BlessTimerPhase, index: number, round: number) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessTimer.css";

  let {
    expression,
    expressionMotion,
    mode = "countdown",
    duration = 60,
    phases,
    rounds = 1,
    autostart = false,
    controls = true,
    label = "Timer",
    labels,
    running = $bindable(false),
    onfinish,
    onphase,
    class: className = "",
    ...rest
  }: BlessTimerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTimer");
  const text = $derived<BlessTimerLabels>({
    start: "Start",
    resume: "Resume",
    pause: "Pause",
    reset: "Reset",
    finished: "Finished",
    round: (r: number, n: number) => `round ${r} of ${n}`,
    ...(pack() as Partial<BlessTimerLabels>),
    ...labels,
  });

  let elapsed = $state(0); // ms
  let finished = $state(false);
  let live = $state("");
  let base = 0;
  let t0 = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const plan = $derived<BlessTimerPhase[]>(
    mode === "interval" ? (phases ?? []) : [{ label: "", seconds: duration }],
  );
  const totalRounds = $derived(mode === "interval" ? rounds : 1);
  const lap = $derived(plan.reduce((a, p) => a + p.seconds, 0) * 1000);
  const total = $derived(lap * totalRounds);

  /** where the clock is: phase, round and the milliseconds left in that phase */
  const at = $derived.by(() => {
    if (mode === "stopwatch") return { i: 0, round: 1, left: elapsed };
    const e = Math.min(elapsed, total);
    const inLap = lap ? (e >= total ? lap : e % lap) : 0;
    const round = Math.min(totalRounds, Math.floor(e / (lap || 1)) + 1);
    let acc = 0;
    for (let i = 0; i < plan.length; i++) {
      const ms = plan[i]!.seconds * 1000;
      if (inLap < acc + ms || i === plan.length - 1) {
        return {
          i,
          round: e >= total ? totalRounds : round,
          left: Math.max(0, acc + ms - inLap),
        };
      }
      acc += ms;
    }
    return { i: 0, round: 1, left: 0 };
  });

  const pad = (n: number) => String(n).padStart(2, "0");

  function clock(ms: number, up: boolean) {
    const s = up ? Math.floor(ms / 1000) : Math.ceil(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h ? `${h}:${pad(m)}` : pad(m)}:${pad(s % 60)}`;
  }

  const display = $derived(clock(at.left, mode === "stopwatch"));
  const phase = $derived(mode === "interval" ? plan[at.i] : undefined);
  const sub = $derived(phase ? `${phase.label} · ${text.round(at.round, totalRounds)}` : "");

  export function start() {
    running = true;
  }

  export function pause() {
    running = false;
  }

  export function reset() {
    stop();
    elapsed = 0;
    base = 0;
    finished = false;
    live = "";
    if (running) begin();
  }

  export function toggle() {
    running = !running;
  }

  function tick() {
    elapsed = base + (performance.now() - t0);
    if (mode !== "stopwatch" && elapsed >= total) {
      elapsed = total;
      stop();
      finished = true;
      running = false;
      live = text.finished;
      onfinish?.();
    }
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
  }

  function begin() {
    if (timer || (mode !== "stopwatch" && !total)) return;
    if (finished) reset();
    base = elapsed;
    t0 = performance.now();
    timer = setInterval(tick, 100);
  }

  let initialized = false;
  $effect(() => {
    if (!initialized) {
      initialized = true;
      if (autostart && !running) {
        running = true;
      }
    }
  });

  $effect(() => {
    const isRunning = running;
    untrack(() => {
      if (isRunning) begin();
      else if (timer) {
        tick();
        stop();
      }
    });
  });

  $effect(() => () => stop());

  // by content: a list in the template is a new list on each render of the parent
  let prevConfig: string | undefined;
  $effect(() => {
    const cfg = JSON.stringify([mode, duration, phases, rounds]);
    if (prevConfig !== undefined && prevConfig !== cfg) {
      untrack(() => reset());
    }
    prevConfig = cfg;
  });

  // announce phase changes
  let prevPhaseKey: string | undefined;
  $effect(() => {
    const key = `${at.i}:${at.round}`;
    if (prevPhaseKey !== undefined && prevPhaseKey !== key) {
      untrack(() => {
        const p = plan[at.i];
        if (!p || mode !== "interval" || !running) return;
        live = `${p.label}, ${text.round(at.round, totalRounds)}`;
        onphase?.(p, at.i, at.round);
      });
    }
    prevPhaseKey = key;
  });
</script>

<div
  class={["bless-timer", finished ? "bless-timer--done" : "", className].filter(Boolean).join(" ")}
  role="timer"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {#if sub}
    <span class="bless-timer__phase">{sub}</span>
  {/if}
  <span class="bless-timer__clock">{display}</span>
  {#if controls}
    <span class="bless-timer__controls">
      {#if !running}
        <BlessButton onclick={start}>
          {elapsed && !finished ? text.resume : text.start}
        </BlessButton>
      {:else}
        <BlessButton variant="outline" onclick={pause}>{text.pause}</BlessButton>
      {/if}
      <BlessButton variant="ghost" disabled={!elapsed} onclick={reset}>{text.reset}</BlessButton>
    </span>
  {/if}
  <span class="bless-timer__live bless-sr" aria-live="polite">{live}</span>
</div>
