// Derive an AA-compliant Blessing UI accent palette from a single petal hex color.
// Checks all three moods: Daylight, Golden hour, and Night.
import { apcaContrast, contrastRatio, hexToRgb } from "./contrast";

export interface BlessMoodSurfaces {
  readonly daylight: { readonly bg: string; readonly surface: string };
  readonly golden: { readonly bg: string; readonly surface: string };
  readonly night: { readonly bg: string; readonly surface: string };
}

export const BLESS_MOOD_SURFACES: BlessMoodSurfaces = {
  daylight: { bg: "#f6f1ee", surface: "#fffefd" },
  golden: { bg: "#f6e7d4", surface: "#fff9f1" },
  night: { bg: "#111525", surface: "#1c2136" },
};

export interface BlessDerivedPalette {
  accent: string;
  accentText: string;
  accentTextDark: string;
  accentSoft: string;
  accent2: string;
  badge: string;
  chart1: string;
}

/**
 * Derive a WCAG 2.1 AA palette from one hex color across Daylight, Golden hour, and Night.
 * Accent text also reaches APCA Lc 60, because a light text that passes 4.5:1 can still read faint on Night.
 * Throws if `petal` is not a valid 3- or 6-digit hex color.
 */
export function derivePalette(
  petal: string,
  surfaces: BlessMoodSurfaces = BLESS_MOOD_SURFACES,
): BlessDerivedPalette {
  if (!hexToRgb(petal)) {
    throw new Error(`Invalid hex color: ${petal}`);
  }
  const lightSurfaces = [
    surfaces.daylight.bg,
    surfaces.daylight.surface,
    surfaces.golden.bg,
    surfaces.golden.surface,
  ];
  const darkSurfaces = [surfaces.night.bg, surfaces.night.surface];

  const accent = stepUntil(petal, (c) => (contrastRatio(c, "#ffffff") ?? 0) >= 4.5, "shade");
  const isPale = (contrastRatio(petal, "#ffffff") ?? 0) < 3;

  return {
    accent,
    accentText: stepUntil(petal, (c) => readable(c, lightSurfaces), "shade"),
    accentTextDark: stepUntil(petal, (c) => readable(c, darkSurfaces), "tint"),
    accentSoft: isPale ? petal : tint(petal, 0.45),
    accent2: isPale ? tint(accent, 0.15) : tint(petal, 0.15),
    badge: accent,
    chart1: stepUntil(petal, (c) => minContrast(c, lightSurfaces) >= 3, "shade"),
  };
}

/** Format a derived palette as a CSS custom-property block for `[data-palette="<name>"]`. */
export function paletteCss(name: string, palette: BlessDerivedPalette): string {
  const safe =
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-") || "custom";
  const sel = `:root[data-palette="${safe}"]`;
  return [
    `${sel} {`,
    `  --bless-color-accent: ${palette.accent};`,
    `  --bless-color-accent-text: ${palette.accentText};`,
    `  --bless-color-accent-soft: ${palette.accentSoft};`,
    `  --bless-color-accent-2: ${palette.accent2};`,
    `  --bless-color-badge: ${palette.badge};`,
    `  --bless-color-chart-1: ${palette.chart1};`,
    `}`,
    `${sel}[data-theme="dark"] {`,
    `  --bless-color-accent-text: ${palette.accentTextDark};`,
    `}`,
    `@media (prefers-color-scheme: dark) {`,
    `  ${sel}:not([data-theme="light"], [data-theme="golden"]) {`,
    `    --bless-color-accent-text: ${palette.accentTextDark};`,
    `  }`,
    `}`,
    "",
  ].join("\n");
}

function stepUntil(
  hex: string,
  ok: (candidate: string) => boolean,
  mode: "shade" | "tint",
): string {
  for (let i = 0; i <= 100; i++) {
    const candidate = mode === "shade" ? shade(hex, 1 - i / 100) : tint(hex, i / 100);
    if (ok(candidate)) return candidate;
  }
  return mode === "shade" ? "#000000" : "#ffffff";
}

/** Text that passes WCAG 4.5:1 and APCA Lc 60 on every background. */
function readable(fg: string, bgs: readonly string[]): boolean {
  return (
    minContrast(fg, bgs) >= 4.5 && bgs.every((bg) => Math.abs(apcaContrast(fg, bg) ?? 0) >= 60)
  );
}

function minContrast(fg: string, bgs: readonly string[]): number {
  return Math.min(...bgs.map((bg) => contrastRatio(fg, bg) ?? 0));
}

function shade(hex: string, factor: number): string {
  const rgb = hexToRgb(hex)!;
  return toHex([rgb[0] * factor, rgb[1] * factor, rgb[2] * factor]);
}

function tint(hex: string, factor: number): string {
  const rgb = hexToRgb(hex)!;
  return toHex([
    rgb[0] + (255 - rgb[0]) * factor,
    rgb[1] + (255 - rgb[1]) * factor,
    rgb[2] + (255 - rgb[2]) * factor,
  ]);
}

function toHex(channels: [number, number, number]): string {
  return (
    "#" +
    channels
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
