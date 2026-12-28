import { describe, expect, it } from "vitest";
import { apcaContrast, contrastRatio } from "./contrast";
import { BLESS_MOOD_SURFACES, derivePalette, paletteCss } from "./palette";

describe("derivePalette", () => {
  it("meets WCAG AA and APCA Lc 60 for text across Daylight, Golden hour, and Night", () => {
    for (const petal of ["#e85078", "#1667de", "#c8e018", "#2a9d8f", "#5870f8"]) {
      const p = derivePalette(petal);
      expect(contrastRatio(p.accent, "#ffffff")!).toBeGreaterThanOrEqual(4.5);
      for (const bg of [
        BLESS_MOOD_SURFACES.daylight.bg,
        BLESS_MOOD_SURFACES.daylight.surface,
        BLESS_MOOD_SURFACES.golden.bg,
        BLESS_MOOD_SURFACES.golden.surface,
      ]) {
        expect(contrastRatio(p.accentText, bg)!).toBeGreaterThanOrEqual(4.5);
        expect(
          Math.abs(apcaContrast(p.accentText, bg)!),
          `${petal} text on ${bg}`,
        ).toBeGreaterThanOrEqual(60);
        expect(contrastRatio(p.chart1, bg)!).toBeGreaterThanOrEqual(3);
      }
      for (const bg of [BLESS_MOOD_SURFACES.night.bg, BLESS_MOOD_SURFACES.night.surface]) {
        expect(contrastRatio(p.accentTextDark, bg)!).toBeGreaterThanOrEqual(4.5);
        expect(
          Math.abs(apcaContrast(p.accentTextDark, bg)!),
          `${petal} dark text on ${bg}`,
        ).toBeGreaterThanOrEqual(60);
      }
    }
  });

  it("throws on invalid hex input", () => {
    expect(() => derivePalette("not-a-color")).toThrow(/Invalid hex color/);
  });

  it("renders valid custom palette CSS", () => {
    const css = paletteCss("Ocean Blue", derivePalette("#1667de"));
    expect(css).toContain(':root[data-palette="ocean-blue"]');
    expect(css).toContain("--bless-color-accent:");
    expect(css).toContain('[data-theme="dark"]');
    expect(css).toContain(':not([data-theme="light"], [data-theme="golden"])');
  });
});
