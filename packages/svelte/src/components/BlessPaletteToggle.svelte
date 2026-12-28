<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPaletteToggleLabels {
    palette: string;
  }

  export interface BlessPaletteToggleProps extends BlessExpressionOptions {
    /** the name of the group for screen readers; wins over `labels.palette` */
    label?: string;
    /** include the default palette's swatch (Megumi), which clears any other */
    showDefault?: boolean;
    labels?: Partial<BlessPaletteToggleLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { blessPalettes, useTheme, type BlessPalette } from "../runes/useTheme.svelte";
  import "@blessing-ui/core/styles/components/BlessPaletteToggle.css";

  let {
    expression,
    expressionMotion,
    label,
    showDefault = true,
    labels,
    class: className = "",
    ...rest
  }: BlessPaletteToggleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPaletteToggle");
  // the palette names stay as they are: they are names, not words
  const groupName = $derived(
    label ?? labels?.palette ?? (pack().palette as string | undefined) ?? "Palette",
  );
  const themeCtrl = useTheme();
  const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
  const shown = $derived(showDefault ? blessPalettes : blessPalettes.slice(1));
</script>

<div
  class={["bless-palette", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={groupName}
  {...rest}
  {...expressionFrame()}
>
  {#each shown as p (p.name)}
    <button
      type="button"
      class="bless-palette__swatch"
      style={`--_c:${p.color}`}
      aria-label={cap(p.name)}
      title={cap(p.name)}
      aria-pressed={themeCtrl.palette === p.name}
      onclick={() => themeCtrl.setPalette(p.name as BlessPalette)}
    ></button>
  {/each}
</div>
