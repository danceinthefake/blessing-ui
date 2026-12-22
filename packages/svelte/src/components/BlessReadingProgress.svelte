<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessReadingProgressLabels {
    label: string;
    left: (minutes: number) => string;
  }

  export interface BlessReadingProgressProps extends BlessExpressionOptions {
    target?: HTMLElement | string;
    position?: "fixed" | "sticky";
    minutes?: boolean;
    wpm?: number;
    labels?: Partial<BlessReadingProgressLabels>;
    onfinish?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessReadingProgress.css";

  let {
    expression,
    expressionMotion,
    target,
    position = "fixed",
    minutes = false,
    wpm = 230,
    labels,
    onfinish,
    class: className = "",
    ...rest
  }: BlessReadingProgressProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReadingProgress");
  const text = $derived<BlessReadingProgressLabels>({
    label: "Reading progress",
    left: (m: number) => (m < 1 ? "Less than a minute left" : `${m} min left`),
    ...(pack() as Partial<BlessReadingProgressLabels>),
    ...labels,
  });

  let progress = $state(0);
  let words = $state(0);
  let el = $state<HTMLElement | undefined>();
  let bar = $state<HTMLElement | undefined>();
  let own = $state(false);
  let frame = 0;
  let watch: MutationObserver | undefined;

  function read() {
    frame = 0;
    if (!el) return;
    let p: number;
    if (own) {
      p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
    } else {
      const r = el.getBoundingClientRect();
      p = -r.top / Math.max(1, r.height - window.innerHeight);
    }
    const next = Math.min(1, Math.max(0, p));
    if (next === 1 && progress < 1) onfinish?.();
    progress = next;
  }

  const onScroll = () => {
    frame ||= requestAnimationFrame(read);
  };

  function bind() {
    if (el) (own ? el : window).removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    cancelAnimationFrame(frame);
    frame = 0;

    el =
      typeof target === "string"
        ? (document.querySelector<HTMLElement>(target) ?? undefined)
        : (target ?? document.documentElement);
    if (!el) return;
    const o = getComputedStyle(el).overflowY;
    own = el !== document.documentElement && (o === "auto" || o === "scroll");
    (own ? el : window).addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    words = wordCount(el);
    read();
    if (typeof MutationObserver !== "function") return;
    watch?.disconnect();
    const mine = bar;
    watch = new MutationObserver((records) => {
      if (!el || (mine && records.every((record) => mine.contains(record.target)))) return;
      const next = wordCount(el);
      if (next !== words) words = next;
    });
    watch.observe(el, { childList: true, subtree: true, characterData: true });
  }

  function wordCount(node: HTMLElement) {
    return (node.textContent ?? "").split(/\s+/).filter(Boolean).length;
  }

  $effect(() => {
    target;
    bind();
    return () => {
      watch?.disconnect();
      if (el) (own ? el : window).removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  });

  const left = $derived(Math.round((words * (1 - progress)) / wpm));
  const pct = $derived(Math.round(progress * 100));
</script>

<div
  bind:this={bar}
  class={["bless-reading", `bless-reading--${position}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div
    class="bless-reading__track"
    role="progressbar"
    aria-label={text.label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={pct}
    aria-valuetext={minutes ? `${pct}%, ${text.left(left)}` : undefined}
  >
    <span class="bless-reading__bar" style={`transform: scaleX(${progress})`}></span>
  </div>
  {#if minutes}<span class="bless-reading__left" aria-hidden="true">{text.left(left)}</span>{/if}
</div>
