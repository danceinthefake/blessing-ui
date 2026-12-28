<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessContrastCheckerLabels {
    text: string;
    background: string;
    swap: string;
    ratio: string;
    sample: string;
    pass: string;
    fail: string;
    invalid: string;
    aaText: string;
    aaLarge: string;
    aaaText: string;
    aaaLarge: string;
    ui: string;
  }

  export interface BlessContrastCheckerProps extends BlessExpressionOptions {
    text?: string;
    background?: string;
    labels?: Partial<BlessContrastCheckerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { contrastRatio, hexToRgb, wcagLevels } from "@blessing-ui/core/utils/contrast";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessContrastChecker.css";

  const FIELDS = ["text", "background"] as const;
  const LEVELS = ["aaText", "aaLarge", "aaaText", "aaaLarge", "ui"] as const;

  let {
    expression,
    expressionMotion,
    text: fg = $bindable("#3f4245"),
    background: bg = $bindable("#f4f4f5"),
    labels,
    class: className = "",
    ...rest
  }: BlessContrastCheckerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessContrastChecker");
  const copy = $derived<BlessContrastCheckerLabels>({
    text: "Text color",
    background: "Background",
    swap: "Swap the colors",
    ratio: "Contrast ratio",
    sample: "The quick brown fox jumps over the lazy dog.",
    pass: "Pass",
    fail: "Fail",
    invalid: "Write the colors as hex, such as #3f4245.",
    aaText: "AA, normal text",
    aaLarge: "AA, large text",
    aaaText: "AAA, normal text",
    aaaLarge: "AAA, large text",
    ui: "Parts of the interface",
    ...(pack() as Partial<BlessContrastCheckerLabels>),
    ...labels,
  });

  const ratio = $derived(contrastRatio(fg, bg));
  const checks = $derived.by(() => {
    if (ratio === undefined) return [];
    const l = wcagLevels(ratio);
    return LEVELS.map((k) => ({
      k,
      label: copy[k],
      ok: l[k],
    }));
  });
  const shown = $derived(
    ratio === undefined ? "–" : `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`,
  );

  /** Expand short hex forms so the color input receives #rrggbb. */
  function full(hex: string): string {
    const rgb = hexToRgb(hex);
    return rgb ? `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}` : "#000000";
  }

  function updateField(field: (typeof FIELDS)[number], value: string) {
    if (field === "text") fg = value;
    else bg = value;
  }

  function swap() {
    [fg, bg] = [bg, fg];
  }
</script>

<div
  class={["bless-contrast", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-contrast__inputs">
    {#each FIELDS as f (f)}
      <label class="bless-contrast__field">
        <span class="bless-contrast__label">{copy[f]}</span>
        <span class="bless-contrast__pair">
          <input
            type="color"
            class="bless-contrast__swatch"
            value={full(f === "text" ? fg : bg)}
            aria-label={copy[f]}
            oninput={(e) => updateField(f, e.currentTarget.value)}
          />
          <input
            class="bless-contrast__hex"
            aria-label={`${copy[f]}, hex`}
            value={f === "text" ? fg : bg}
            spellcheck="false"
            oninput={(e) => updateField(f, e.currentTarget.value)}
          />
        </span>
      </label>
    {/each}
    <button
      type="button"
      class="bless-contrast__swap"
      aria-label={copy.swap}
      title={copy.swap}
      onclick={swap}
    >
      ⇄
    </button>
  </div>
  <div
    class="bless-contrast__sample"
    style={ratio === undefined ? undefined : `color:${fg};background:${bg}`}
  >
    <strong class="bless-contrast__big">Aa</strong>
    <span>{copy.sample}</span>
  </div>
  <p class="bless-contrast__ratio" role="status">
    <span>{copy.ratio}</span>
    <strong>{shown}</strong>
  </p>
  {#if ratio === undefined}
    <p class="bless-contrast__invalid">{copy.invalid}</p>
  {:else}
    <ul class="bless-contrast__checks">
      {#each checks as c (c.k)}
        <li class={c.ok ? "is-pass" : "is-fail"}>
          <span class="bless-contrast__mark" aria-hidden="true">{c.ok ? "✓" : "✕"}</span>
          {c.label}: <strong>{c.ok ? copy.pass : copy.fail}</strong>
        </li>
      {/each}
    </ul>
  {/if}
</div>
