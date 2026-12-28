<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWaveformProps extends BlessExpressionOptions {
    /** the position from 0 (start) to 1 (end) */
    value?: number;
    /** loudness per slice, 0 to 1. Compute them on your server for a long file. */
    peaks?: number[];
    /** an audio URL to decode in the browser when you have no `peaks` */
    src?: string;
    /** bars drawn */
    bars?: number;
    height?: number;
    /** names the seek control */
    label?: string;
    /** text for the position, for example `(p) => "1:05"`. Default: a percent. */
    valueText?: (position: number) => string;
    disabled?: boolean;
    class?: string;
    style?: string;
    onseek?: (position: number) => void;
    onerror?: (error: unknown) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { downsample, loadPeaks } from "@blessing-ui/core/helpers/waveform";
  import "@blessing-ui/core/styles/components/BlessWaveform.css";

  let {
    expression,
    expressionMotion,
    value = $bindable(0),
    peaks,
    src,
    bars = 64,
    height = 48,
    label = "Seek",
    valueText,
    disabled = false,
    class: className = "",
    style = "",
    onseek,
    onerror,
    ...rest
  }: BlessWaveformProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  let decoded = $state<number[]>([]);

  // decode after mount only: the server has no audio, and the bars fill in once the file is read
  $effect(() => {
    if (peaks || !src || typeof window === "undefined") {
      decoded = [];
      return;
    }
    let cancelled = false;
    const currentSrc = src;
    const currentBars = bars;
    loadPeaks(currentSrc, currentBars)
      .then((res) => {
        if (!cancelled) decoded = res;
      })
      .catch((e) => {
        if (!cancelled) {
          decoded = [];
          onerror?.(e);
        }
      });
    return () => {
      cancelled = true;
    };
  });

  const shown = $derived(downsample(peaks ?? decoded, bars));
  const text = $derived(valueText ? valueText(value) : `${Math.round(value * 100)}%`);
  const mergedStyle = $derived(
    style ? `block-size:${height}px;${style}` : `block-size:${height}px`,
  );

  function onInput(e: Event) {
    const at = Number((e.currentTarget as HTMLInputElement).value);
    value = at;
    onseek?.(at);
  }
</script>

<div
  class={["bless-wave", disabled ? "bless-wave--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-wave__bars" aria-hidden="true">
    {#each shown as p, i (i)}
      <span
        class={[
          "bless-wave__bar",
          (i + 0.5) / shown.length <= value ? "bless-wave__bar--played" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={`block-size:${Math.max(4, Math.round(p * 1000) / 10)}%`}
      ></span>
    {/each}
  </div>
  <!-- a native range lies over the bars, so the pointer and the keyboard both seek -->
  <input
    class="bless-wave__range"
    type="range"
    min="0"
    max="1"
    step="0.01"
    {value}
    {disabled}
    aria-label={label}
    aria-valuetext={text}
    oninput={onInput}
  />
</div>
