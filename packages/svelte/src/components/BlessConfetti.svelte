<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessConfettiProps extends BlessExpressionOptions {
    /** pieces per burst */
    count?: number;
    /** token names (`chart-2`, `accent`…) or CSS colours */
    colors?: string[];
    /** milliseconds until the last piece has faded */
    duration?: number;
    /** width of the cone the pieces leave in, degrees; 360 is all around */
    spread?: number;
    /** launch strength, px per second */
    power?: number;
    gravity?: number;
    class?: string;
    onfinish?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { burst, step, type Particle } from "@blessing-ui/core/utils/confetti";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessConfetti.css";

  const DEFAULT_COLORS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "warning"];

  let {
    expression,
    expressionMotion,
    count = 90,
    colors = DEFAULT_COLORS,
    duration = 2200,
    spread = 80,
    power = 900,
    gravity = 1400,
    class: className = "",
    onfinish,
    ...rest
  }: BlessConfettiProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let canvas = $state<HTMLCanvasElement | undefined>();
  let pieces: Particle[] = [];
  let raf = 0;
  let last = 0;

  /**
   * Throw a burst. `from` is a point in viewport px or an element to burst out of (default: the
   * middle of the window); `angle` points the cone (default straight up). Does nothing under
   * `prefers-reduced-motion`.
   */
  export function fire(from?: { x: number; y: number } | HTMLElement, angle = 270) {
    const cv = canvas;
    if (!cv || typeof window === "undefined" || reducedMotion()) {
      onfinish?.();
      return;
    }
    const k = window.devicePixelRatio || 1;
    cv.width = window.innerWidth * k;
    cv.height = window.innerHeight * k;
    let origin = { x: window.innerWidth / 2, y: window.innerHeight * 0.65 };
    if (from) {
      if (typeof HTMLElement !== "undefined" && from instanceof HTMLElement) {
        const r = from.getBoundingClientRect();
        origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      } else if ("x" in from && "y" in from) {
        origin = from;
      }
    }
    pieces.push(
      ...burst({
        count,
        origin,
        angle,
        spread,
        power,
        colors: colors.map(resolve),
      }),
    );
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  export function stop() {
    if (raf && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(raf);
    }
    raf = 0;
    pieces = [];
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  }

  function resolve(c: string) {
    return /^[a-z0-9-]+$/i.test(c) && canvas
      ? getComputedStyle(canvas).getPropertyValue(`--bless-color-${c}`).trim() || c
      : c;
  }

  function frame(now: number) {
    const cv = canvas;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return stop();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, cv.width, cv.height);
    const k = window.devicePixelRatio || 1;
    for (const p of pieces) {
      step(p, dt, gravity, duration / 1000);
      if (p.life <= 0) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 3);
      ctx.fillStyle = p.color;
      ctx.translate(p.x * k, p.y * k);
      ctx.rotate(p.rot);
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, (p.size * k) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect((-p.size * k) / 2, (-p.size * k) / 3, p.size * k, (p.size * k) / 1.6);
      }
      ctx.restore();
    }
    pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
    if (pieces.length) {
      raf = requestAnimationFrame(frame);
    } else {
      stop();
      onfinish?.();
    }
  }

  $effect(() => () => stop());
</script>

<canvas
  bind:this={canvas}
  class={["bless-confetti", className].filter(Boolean).join(" ")}
  aria-hidden="true"
  {...rest}
  {...expressionFrame()}
></canvas>
