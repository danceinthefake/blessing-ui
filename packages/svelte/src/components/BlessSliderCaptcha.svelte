<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSliderCaptchaLabels {
    slide: string;
    verified: string;
    failed: string;
  }

  export interface BlessSliderCaptchaProps extends BlessExpressionOptions {
    /** background picture; without it a checker pattern is drawn */
    src?: string;
    /** how close counts, as a fraction of the track (0.03 = 3%) */
    tolerance?: number;
    /** the instruction on the track; without it, the words come from `labels.slide` */
    label?: string;
    labels?: Partial<BlessSliderCaptchaLabels>;
    /** true once solved; the widget then stays locked until `reset()` */
    verified?: boolean;
    class?: string;
    onverify?: (info: { ms: number }) => void;
    onfail?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSliderCaptcha.css";

  let {
    expression,
    expressionMotion,
    src,
    tolerance = 0.03,
    label,
    labels,
    verified = $bindable(false),
    class: className = "",
    onverify,
    onfail,
    ...rest
  }: BlessSliderCaptchaProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSliderCaptcha");
  const text = $derived<BlessSliderCaptchaLabels>({
    slide: "Slide the piece into the gap",
    verified: "Verified",
    failed: "Not quite, try again",
    ...(pack() as Partial<BlessSliderCaptchaLabels>),
    ...labels,
  });

  const id = $props.id();
  let stage = $state<HTMLElement | undefined>();
  let track = $state<HTMLElement | undefined>();
  let handleEl = $state<HTMLElement | undefined>();
  let W = $state(320);
  const H = () => Math.round(W / 2);
  const PIECE = 0.16;
  let f = $state(0);
  let gap = $state({ at: 0.6, y: 0.3 });
  let dragging = $state(false);
  let failed = $state(false);
  let live = $state("");
  let started = 0;
  let from = { x: 0, f: 0 };

  function shuffle() {
    gap = { at: 0.35 + Math.random() * 0.55, y: 0.1 + Math.random() * 0.5 };
  }

  $effect(() => {
    if (typeof window === "undefined") return;
    shuffle();
    const el = stage;
    if (!el) return;
    W = el.clientWidth || 320;
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => (W = el.clientWidth || 320));
    ro.observe(el);
    return () => ro.disconnect();
  });

  const size = () => W * PIECE;
  const gapX = () => gap.at * W * (1 - PIECE);
  const gapY = () => gap.y * (H() - size());
  const stageBg = $derived(
    src ? `background-image: url(${src}); background-size: ${W}px ${H()}px` : "",
  );
  const pieceStyle = $derived(
    [stageBg, src ? `background-position: -${gapX()}px -${gapY()}px` : ""]
      .filter(Boolean)
      .join("; "),
  );

  function check() {
    if (verified) return;
    if (Math.abs(f - gap.at) <= tolerance) {
      verified = true;
      f = gap.at;
      live = text.verified;
      onverify?.({ ms: Math.round(performance.now() - started) });
    } else {
      failed = true;
      live = text.failed;
      onfail?.();
      f = 0;
      shuffle();
    }
  }

  export function reset() {
    verified = false;
    failed = false;
    f = 0;
    live = "";
    shuffle();
  }

  // the miss stays on the handle and the edge until the next try
  function retry() {
    if (!failed) return;
    failed = false;
    live = "";
  }

  function down(e: PointerEvent) {
    if (verified || e.button) return;
    retry();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    from = { x: e.clientX, f };
    dragging = true;
    if (!started || f === 0) started = performance.now();
  }

  function move(e: PointerEvent) {
    if (!dragging) return;
    const tw = track?.clientWidth || 0;
    const hw = handleEl?.offsetWidth || 0;
    const travel = tw && hw ? tw - hw : (stage?.clientWidth || W) - size();
    f = Math.min(1, Math.max(0, from.f + (e.clientX - from.x) / travel));
  }

  function up() {
    if (!dragging) return;
    dragging = false;
    check();
  }

  function onKey(e: KeyboardEvent) {
    if (verified) return;
    const step = e.shiftKey ? 0.1 : 0.01;
    const to: Record<string, number> = {
      ArrowLeft: f - step,
      ArrowRight: f + step,
      Home: 0,
      End: 1,
    };
    if (e.key in to) {
      e.preventDefault();
      retry();
      if (!f) started = performance.now();
      f = Math.min(1, Math.max(0, to[e.key]!));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      check();
    }
  }
</script>

<div
  class={[
    "bless-captcha",
    verified ? "bless-captcha--ok" : "",
    failed ? "bless-captcha--fail" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div
    bind:this={stage}
    class="bless-captcha__stage"
    style:height="{H()}px"
    style={stageBg}
    aria-hidden="true"
  >
    <span
      class="bless-captcha__gap"
      style:width="{size()}px"
      style:height="{size()}px"
      style:left="{gapX()}px"
      style:top="{gapY()}px"
    ></span>
    <span
      class={["bless-captcha__piece", dragging ? "bless-captcha__piece--drag" : ""]
        .filter(Boolean)
        .join(" ")}
      style:width="{size()}px"
      style:height="{size()}px"
      style:top="{gapY()}px"
      style:left="{f * (W - size())}px; {pieceStyle}"
    ></span>
  </div>
  <div bind:this={track} class="bless-captcha__track">
    <span id="{id}-l" class="bless-captcha__label">
      {verified ? text.verified : (label ?? text.slide)}
    </span>
    <button
      bind:this={handleEl}
      type="button"
      class={["bless-captcha__handle", dragging ? "bless-captcha__handle--drag" : ""]
        .filter(Boolean)
        .join(" ")}
      role="slider"
      aria-labelledby="{id}-l"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.round(f * 100)}
      aria-disabled={verified || undefined}
      style:left="{f * 100}%"
      style:translate="{-f * 100}% 0"
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      onkeydown={onKey}
    >
      <span aria-hidden="true">{verified ? "✓" : failed ? "✕" : "→"}</span>
    </button>
  </div>
  <span class="bless-captcha__live bless-sr" aria-live="polite">{live}</span>
</div>
