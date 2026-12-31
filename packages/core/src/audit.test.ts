// The blessing-ux audit rules, kept as unit tests over the token and component sources.
// WCAG ratios alone passed dark text that APCA reads as too faint, so text also needs APCA Lc 60.
// Field edges need 3:1 (WCAG 1.4.11), pointer targets need 32px, and spacing stays on the 4px grid.
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { apcaContrast, contrastRatio, hexToRgb } from "./utils/contrast";

const APCA_TEXT = 60;
const css = readFileSync(resolve(import.meta.dirname, "../tokens.css"), "utf8");
const componentsDir = resolve(import.meta.dirname, "styles/components");

describe("audit: text tokens read in every mood and palette", () => {
  it("measures APCA as the blessing-ux audit tool does", () => {
    expect(apca("#000000", "#ffffff")).toBeCloseTo(106.04, 1);
    expect(apca("#a3a6ba", "#1c2136")).toBeCloseTo(-52.11, 1);
  });

  for (const mood of moods()) {
    it(`${mood.name}: text, muted, danger, info, and accent text reach Lc ${APCA_TEXT} on bg and surface`, () => {
      const inks = {
        text: mood.text,
        muted: mood.muted,
        danger: mood.danger,
        info: mood.info,
        ...mood.accents,
      };
      for (const [ink, color] of Object.entries(inks)) {
        for (const base of [mood.bg, mood.surface]) {
          expect(
            Math.abs(apca(color, base)),
            `${mood.name} ${ink} ${color} on ${base}`,
          ).toBeGreaterThanOrEqual(APCA_TEXT);
        }
      }
    });

    it(`${mood.name}: soft badge text reaches Lc ${APCA_TEXT} on its own wash`, () => {
      // BlessBadge.css: the wash mixes the fill into what lies below; the ink mixes --bless-badge-ink of the text color in.
      const washes: Array<[string, string, number]> = [
        ["danger", mood.danger, 0.13],
        ["info", mood.info, 0.13],
        ...Object.entries(mood.accents).map(([name, ink]): [string, string, number] => [
          name,
          ink,
          0.13,
        ]),
      ];
      for (const base of [mood.bg, mood.surface, mood.surface2]) {
        for (const [name, ink, share] of washes) {
          const fill =
            name === "danger"
              ? mood.dangerFill
              : name === "info"
                ? mood.infoFill
                : mood.accentFills[name]!;
          const wash = mix(fill, base, share);
          const color = mix(mood.text, ink, mood.badgeInk);
          expect(
            Math.abs(apca(color, wash)),
            `${mood.name} soft ${name} on ${base}`,
          ).toBeGreaterThanOrEqual(APCA_TEXT);
        }
      }
    });

    it(`${mood.name}: a field edge shows 3:1 on bg, surface, and surface-2`, () => {
      expect(token(blockOf(":root {"), "--bless-color-field-edge")).toBe(
        "color-mix(in srgb, var(--bless-color-text-muted) 80%, transparent)",
      );
      for (const base of [mood.bg, mood.surface, mood.surface2]) {
        const edge = mix(mood.muted, base, 0.8);
        expect(
          contrastRatio(edge, base)!,
          `${mood.name} field edge on ${base}`,
        ).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it("every field draws its edge with the field-edge token", () => {
    const fields = componentFiles().filter((file) =>
      /text-muted\) 55%, transparent/.test(read(file)),
    );
    expect(fields, "these fields still use the faint 55% edge").toEqual([]);
  });
});

describe("audit: pointer targets are 32px or more", () => {
  const rule = (file: string, selector: string) => {
    const text = read(file);
    const start = text.indexOf(selector + " {");
    expect(start, `${selector} in ${file}`).toBeGreaterThanOrEqual(0);
    return text.slice(start, text.indexOf("}", start));
  };
  const px = (block: string, property: string) =>
    Number(new RegExp(`${property}:\\s*(\\d+)px`).exec(block)?.[1] ?? 0);

  it("the small button and shared controls follow the pointer minimum", () => {
    expect(px(css, "--bless-target-min")).toBeGreaterThanOrEqual(32);
    expect(rule("BlessButton.css", ".bless-button--sm")).toContain(
      "min-height: var(--bless-target-min)",
    );
    expect(rule("BlessButton.css", ".bless-button")).toContain(
      "min-width: var(--bless-target-min)",
    );
    expect(
      px(rule("BlessButton.css", ".bless-button--icon.bless-button--sm"), "width"),
    ).toBeGreaterThanOrEqual(32);
    expect(css).toMatch(/@media \(any-pointer: coarse\)\s*\{[^}]*--bless-target-min: 44px/);
    const copy = rule("../code-copy.css", ".bless-gherkin__copy,\n.bless-code__copy");
    expect(copy).toContain("min-height: var(--bless-target-min)");
    expect(copy).toContain("min-width: var(--bless-target-min)");
    for (const [component, target] of [
      ["Tree", "tree__row"],
      ["CodeBlock", "code__tab"],
      ["Breadcrumb", "breadcrumb__link"],
      ["Suggestions", "suggestions__chip"],
      ["Chip", "chip__remove"],
      ["Banner", "banner__close"],
      ["Toaster", "toast__close"],
      ["Toaster", "toast__action"],
      ["ScrollTop", "scroll-top"],
    ] as const) {
      const block = rule(`Bless${component}.css`, `.bless-${target}`);
      expect(block).toMatch(/height: .*var\(--bless-target-min\)/);
      if (component !== "Tree") expect(block).toMatch(/width: .*var\(--bless-target-min\)/);
    }
  });
});

/**
 * Known off-grid spacing, frozen on 2026-12-19. A new value off the 4px grid fails the test.
 * When you fix one of these, remove its line, or the test fails and asks you to.
 */
const SPACING_BASELINE = [
  "BlessAnnotator.css 10px",
  "BlessAnnotator.css 10px",
  "BlessAzIndex.css 3px",
  "BlessBottomTabs.css 3px",
  "BlessContinueWatching.css 3px",
  "BlessContinueWatching.css 3px",
  "BlessDeliveryPicker.css 3px",
  "BlessDocumentStatus.css 6px",
  "BlessFloatLabel.css 14px",
  "BlessFloorPlan.css 3px",
  "BlessHeatmapCalendar.css 3px",
  "BlessHeatmapCalendar.css 3px",
  "BlessIncidentTimeline.css 5px",
  "BlessIndicator.css 5px",
  "BlessMapPins.css 31px",
  "BlessMockup.css 10px",
  "BlessMockup.css 5px",
  "BlessMockup.css 6px",
  "BlessNodeGraph.css 6px",
  "BlessNotificationInbox.css 5px",
  "BlessNovelBox.css 3px",
  "BlessOrderBook.css 3px",
  "BlessPosterRow.css 3px",
  "BlessPosterRow.css 3px",
  "BlessPricingTable.css 3px",
  "BlessPyramid.css 3px",
  "BlessSeatPicker.css 6px",
  "BlessSlider.css 7px",
  "BlessSteps.css 14px",
  "BlessSteps.css 5px",
  "BlessStoreLocator.css 3px",
  "BlessStories.css 3px",
  "BlessStories.css 3px",
  "BlessThread.css 15px",
  "BlessThread.css 17px",
  "BlessTimeline.css 3px",
  "BlessTypingIndicator.css 3px",
  "BlessVariantPicker.css 3px",
  "BlessWaffle.css 3px",
  "BlessWorkInstructions.css 3px",
];

describe("audit: spacing stays on the 4px grid", () => {
  it("no component adds a padding, margin, or gap off the grid", () => {
    const found = componentFiles()
      .flatMap((file) => offGrid(read(file)).map((value) => `${file} ${value}`))
      .sort();
    const baseline = [...SPACING_BASELINE].sort();
    const added = without(found, baseline);
    const fixed = without(baseline, found);
    expect(added, "new spacing off the 4px grid").toEqual([]);
    expect(fixed, "these are on the grid now: remove them from SPACING_BASELINE").toEqual([]);
  });
});

// ---- helpers ------------------------------------------------------------------

function apca(fg: string, bg: string): number {
  return apcaContrast(fg, bg)!;
}

/** `share` of `top` over `bottom`, as `color-mix(in srgb, top share, bottom)` gives it. */
function mix(top: string, bottom: string, share: number): string {
  const a = hexToRgb(top)!;
  const b = hexToRgb(bottom)!;
  return (
    "#" +
    a
      .map((v, i) =>
        Math.round(v * share + b[i]! * (1 - share))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

const PALETTES = ["utaha", "izumi", "michiru", "eriri", "tomoya"];

function moods() {
  const root = blockOf(":root {");
  const golden = blockOf(':root[data-theme="golden"] {');
  const dark = blockOf(':root[data-theme="dark"] {');
  const darkAccent = css.slice(css.lastIndexOf(':root[data-theme="dark"] {'));
  const lightFills: Record<string, string> = Object.fromEntries([
    ["megumi", token(root, "--bless-color-accent")],
    ...PALETTES.map((p) => [
      p,
      token(blockOf(`:root[data-palette="${p}"]`), "--bless-color-accent"),
    ]),
  ]);
  const lightInks: Record<string, string> = Object.fromEntries([
    ["megumi", token(root, "--bless-color-accent-text")],
    ...PALETTES.map((p) => [
      p,
      token(blockOf(`:root[data-palette="${p}"]`), "--bless-color-accent-text"),
    ]),
  ]);
  const darkInks: Record<string, string> = Object.fromEntries([
    ["megumi", token(darkAccent, "--bless-color-accent-text")],
    ...PALETTES.map((p) => {
      const m = darkAccent.match(
        new RegExp(`&\\[data-palette="${p}"\\]\\s*\\{[^}]*--bless-color-accent-text:\\s*([^;]+);`),
      );
      return [p, m?.[1]?.trim() ?? lightInks[p]];
    }),
  ]);
  const light = (name: string, block: string) => ({
    name,
    text: token(block, "--bless-color-text"),
    muted: token(block, "--bless-color-text-muted"),
    bg: token(block, "--bless-color-bg"),
    surface: token(block, "--bless-color-surface"),
    surface2: token(block, "--bless-color-surface-2"),
    danger: token(root, "--bless-color-danger-text"),
    dangerFill: token(root, "--bless-color-danger"),
    info: token(root, "--bless-color-info-text"),
    infoFill: token(root, "--bless-color-info"),
    accents: lightInks,
    accentFills: lightFills,
    badgeInk: percent(block.includes("--bless-badge-ink") ? block : root, "--bless-badge-ink"),
  });
  return [
    light("daylight", root),
    light("golden", golden),
    {
      ...light("night", dark),
      danger: token(dark, "--bless-color-danger-text"),
      dangerFill: token(dark, "--bless-color-danger"),
      info: token(dark, "--bless-color-info-text"),
      accents: darkInks,
    },
  ];
}

function percent(block: string, name: string) {
  return Number(token(block, name).replace("%", "")) / 100;
}

function blockOf(selector: string) {
  const start = css.indexOf(selector);
  expect(start, `selector ${selector} not found`).toBeGreaterThanOrEqual(0);
  const open = css.indexOf("{", start);
  let depth = 1;
  let i = open + 1;
  while (i < css.length && depth > 0) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") depth--;
    i++;
  }
  return css.slice(open + 1, i - 1);
}

function token(block: string, name: string) {
  const m = block.match(new RegExp(`${name}:\\s*([^;]+);`));
  expect(m, `token ${name} not found`).not.toBeNull();
  return m![1]!.replace(/\/\*[\s\S]*?\*\//g, "").trim();
}

function componentFiles() {
  return readdirSync(componentsDir)
    .filter((file) => file.endsWith(".css"))
    .sort();
}

function read(file: string) {
  return readFileSync(resolve(componentsDir, file), "utf8");
}

/** Pixel values of padding, margin, and gap that are over 2px and not a multiple of 4. */
function offGrid(text: string): string[] {
  const out: string[] = [];
  const stripped = text.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of stripped.matchAll(
    /(?:^|[;{\s])(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z-]+)?\s*:\s*([^;}]+)/g,
  )) {
    for (const v of m[1]!.matchAll(/(-?\d*\.?\d+)px/g)) {
      const px = Math.abs(Number(v[1]));
      if (px > 2.001 && Math.abs(px / 4 - Math.round(px / 4)) > 0.001)
        out.push(v[1]!.replace(/^-/, "") + "px");
    }
  }
  return out;
}

function without(list: string[], remove: string[]) {
  const rest = [...remove];
  return list.filter((item) => {
    const at = rest.indexOf(item);
    if (at === -1) return true;
    rest.splice(at, 1);
    return false;
  });
}
