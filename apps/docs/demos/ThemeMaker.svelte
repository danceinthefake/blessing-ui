<script lang="ts">
  import {
    BlessCodeBlock,
    BlessColorPicker,
    BlessField,
    BlessInput,
    contrastRatio,
    useTheme,
  } from "blessing-ui";
  import { css, derive, grays, onGrays } from "../.vitepress/theme/palette";
  import PaletteRetint from "./PaletteRetint.svelte";

  let { lang = "en" }: { lang?: string } = $props();
  const theme = useTheme();
  const id = $derived(lang.startsWith("id"));
  const t = $derived(
    id
      ? {
          petal: "Warna kelopak",
          name: "Nama palet",
          nameHelp: "Nilai atribut data-palette.",
          checks: "Kontras",
          white: "Teks putih pada accent",
          text: "accent-text pada bg dan surface, terang",
          dark: "accent-text pada bg dan surface, gelap",
          chart: "chart-1 pada bg dan surface",
          preview: "Pratinjau",
        }
      : {
          petal: "Petal color",
          name: "Palette name",
          nameHelp: "The value of the data-palette attribute.",
          checks: "Contrast",
          white: "White text on accent",
          text: "accent-text on bg and surface, light",
          dark: "accent-text on bg and surface, dark",
          chart: "chart-1 on bg and surface",
          preview: "Preview",
        },
  );

  const petals = [
    { value: "#e85078", label: "Megumi" },
    { value: "#e03028", label: "Utaha" },
    { value: "#4090d0", label: "Izumi" },
    { value: "#b878b0", label: "Michiru" },
    { value: "#c8e018", label: "Eriri" },
    { value: "#5870f8", label: "Tomoya" },
  ];
  let petal = $state("#2a9d8f");
  let name = $state("mine");
  const slug = $derived(
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-") || "mine",
  );
  const p = $derived(derive(petal));
  const code = $derived(css(slug, p));
  // the preview follows the site theme, so it takes the dark text cut on dark
  const vars = $derived({
    "--bless-color-accent": p.accent,
    "--bless-color-accent-text": theme.isDark ? p.dark : p["accent-text"],
    "--bless-color-accent-soft": p["accent-soft"],
    "--bless-color-accent-2": p["accent-2"],
    "--bless-color-badge": p.badge,
    "--bless-color-chart-1": p["chart-1"],
  });
  const style = $derived(
    Object.entries(vars)
      .map(([name, value]) => `${name}: ${value}`)
      .join("; "),
  );
  const checks = $derived([
    { label: t.white, ratio: contrastRatio(p.accent, "#ffffff")!, min: 4.5 },
    { label: t.text, ratio: onGrays(p["accent-text"], grays.light), min: 4.5 },
    { label: t.dark, ratio: onGrays(p.dark, grays.dark), min: 4.5 },
    { label: t.chart, ratio: onGrays(p["chart-1"], grays.light), min: 3 },
  ]);
</script>

<div class="maker">
  <div class="maker__inputs">
    <BlessField label={t.petal}>
      <BlessColorPicker bind:value={petal} swatches={petals} />
    </BlessField>
    <BlessField label={t.name} description={t.nameHelp}>
      <BlessInput bind:value={name} />
    </BlessField>
  </div>
  <section class="maker__preview" {style} aria-label={t.preview}><PaletteRetint /></section>
  <div>
    <p class="maker__head">{t.checks}</p>
    <ul class="maker__checks">
      {#each checks as c (c.label)}
        <li>
          <span>{c.label}</span>
          <span class="maker__ratio">{c.ratio.toFixed(2)}:1 {c.ratio >= c.min ? "✓" : "✗"}</span>
        </li>
      {/each}
    </ul>
  </div>
  <BlessCodeBlock {code} lang="css" filename="palette.css" wrap copy />
</div>

<style>
  .maker {
    display: grid;
    gap: var(--bless-space-5);
  }
  .maker__inputs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--bless-space-4);
  }
  .maker__preview {
    padding: var(--bless-space-4);
    border: 1px solid var(--bless-color-border);
    min-width: 0;
  }
  .maker__preview :global(.row) {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }
  .maker__head {
    margin: 0 0 var(--bless-space-2);
    font-weight: var(--bless-font-weight-bold);
  }
  .maker__checks {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: var(--bless-space-1);
  }
  .maker__checks li {
    display: flex;
    justify-content: space-between;
    gap: var(--bless-space-3);
    border-bottom: 1px solid var(--bless-color-border);
    padding-block: var(--bless-space-1);
  }
  .maker__ratio {
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
</style>
