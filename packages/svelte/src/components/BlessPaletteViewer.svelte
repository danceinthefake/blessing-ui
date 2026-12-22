<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessColorPalette {
    name: string;
    /** the shades, light to dark, each with a label such as `500` and a hex value */
    shades: { label: string; value: string }[];
  }

  export interface BlessPaletteViewerLabels {
    copy: (value: string) => string;
    copied: (value: string) => string;
    onWhite: string;
    onBlack: string;
  }

  export interface BlessPaletteViewerProps extends BlessExpressionOptions {
    palettes: BlessColorPalette[];
    labels?: Partial<BlessPaletteViewerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { contrastRatio } from "@blessing-ui/core/utils/contrast";
  import { copyText } from "@blessing-ui/core/utils/copyText";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPaletteViewer.css";

  let {
    expression,
    expressionMotion,
    palettes,
    labels,
    class: className = "",
    ...rest
  }: BlessPaletteViewerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPaletteViewer");
  const text = $derived<BlessPaletteViewerLabels>({
    copy: (v: string) => `Copy ${v}`,
    copied: (v: string) => `${v} copied`,
    onWhite: "on white",
    onBlack: "on black",
    ...(pack() as Partial<BlessPaletteViewerLabels>),
    ...labels,
  });

  const ratio = (v: string, on: string) => contrastRatio(v, on) ?? 1;
  const cut = (r: number) => (Math.floor(r * 10) / 10).toFixed(1);
  // the label on a swatch takes black or white, whichever reads better
  const ink = (v: string) => (ratio(v, "#000") >= ratio(v, "#fff") ? "#000" : "#fff");

  let status = $state("");
  let last = $state<string | undefined>(undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy(v: string) {
    await copyText(v);
    last = v;
    status = text.copied(v);
    clearTimeout(timer);
    timer = setTimeout(() => {
      last = undefined;
    }, 1500);
  }

  $effect(() => () => clearTimeout(timer));
</script>

<div
  class={["bless-palettes", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each palettes as p (p.name)}
    <section class="bless-palettes__palette" aria-label={p.name}>
      <p class="bless-palettes__name">{p.name}</p>
      <ul class="bless-palettes__shades">
        {#each p.shades as s (s.label)}
          <li class="bless-palettes__shade">
            <button
              type="button"
              class="bless-palettes__swatch"
              style={`background:${s.value};color:${ink(s.value)}`}
              aria-label={text.copy(`${p.name} ${s.label}, ${s.value}`)}
              onclick={() => copy(s.value)}
            >
              <span aria-hidden="true">{s.label}</span>
              <span class="bless-palettes__copied" aria-hidden="true">
                {last === s.value ? "✓" : ""}
              </span>
            </button>
            <code class="bless-palettes__value">{s.value}</code>
            <span class="bless-palettes__ratio">
              {cut(ratio(s.value, "#fff"))}
              {text.onWhite}{#if ratio(s.value, "#fff") >= 4.5}<b> {" "}AA</b>{/if}
            </span>
            <span class="bless-palettes__ratio">
              {cut(ratio(s.value, "#000"))}
              {text.onBlack}{#if ratio(s.value, "#000") >= 4.5}<b> {" "}AA</b>{/if}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
  <span class="bless-sr" role="status">{status}</span>
</div>
