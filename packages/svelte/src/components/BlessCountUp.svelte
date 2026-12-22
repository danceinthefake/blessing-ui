<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCountUpProps extends BlessExpressionOptions {
    value: number;
    /** milliseconds to travel from the shown number to `value` */
    duration?: number;
    locale?: string;
    /** `Intl.NumberFormat` options: `{ style: "currency", currency: "IDR" }` */
    options?: Intl.NumberFormatOptions;
    /** start at 0 and count up when first shown; off shows `value` straight away */
    appear?: boolean;
    /** roll each digit in its own column, like an odometer */
    odometer?: boolean;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessCountUp.css";
  import "@blessing-ui/core/styles/sr.css";

  const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

  let {
    expression,
    expressionMotion,
    value,
    duration = 800,
    locale,
    options,
    appear = true,
    odometer = false,
    class: className = "",
    ...rest
  }: BlessCountUpProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  let animated = $state<number | null>(null);
  const shown = $derived(animated ?? (appear ? 0 : value));
  const fmt = $derived(new Intl.NumberFormat(locale, options));

  /** decimals the number is shown with, so a whole-number target never flickers through fractions */
  const digits = $derived.by(() => {
    const o = options ?? {};
    const explicit =
      o.style === "currency" ||
      o.style === "percent" ||
      o.minimumFractionDigits != null ||
      o.maximumFractionDigits != null;
    return explicit || !Number.isInteger(value)
      ? (fmt.resolvedOptions().maximumFractionDigits ?? 0)
      : 0;
  });

  const text = (n: number) => fmt.format(n);
  const round = (n: number) => Math.round(n * 10 ** digits) / 10 ** digits;
  const final = $derived(text(value));
  const parts = $derived(Array.from(text(shown)));

  let initialized = false;

  $effect(() => {
    const target = value;
    const dur = duration;
    const shouldAppear = appear;
    const from = untrack(() => (initialized ? shown : shouldAppear ? 0 : target));
    initialized = true;

    if (typeof requestAnimationFrame !== "function" || reducedMotion() || !dur || from === target) {
      animated = target;
      return;
    }

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      // the time of the first frame can be before t0
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      animated = round(from + (target - from) * (1 - (1 - k) ** 3)); // ease-out cubic
      if (k < 1) raf = requestAnimationFrame(tick);
      else animated = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<span
  class={["bless-countup", odometer ? "bless-countup--odometer" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-countup__visual" aria-hidden="true">
    {#if odometer}
      {#each parts as c, i (i)}
        {#if /\d/.test(c)}
          <span class="bless-countup__digit">
            <span class="bless-countup__reel" style={`--bless-digit:${c}`}>
              {#each DIGITS as d (d)}
                <i>{d}</i>
              {/each}
            </span>
          </span>
        {:else}
          <span>{c}</span>
        {/if}
      {/each}
    {:else}
      {text(shown)}
    {/if}
  </span>
  <span class="bless-countup__final bless-sr">{final}</span>
</span>
