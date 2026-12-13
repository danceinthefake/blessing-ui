import { readStore, removeStore, writeStore } from "@blessing-ui/core/utils/storage";

/** the moods: light is daylight, dark is night, golden is golden hour */
export type BlessTheme = "light" | "dark" | "golden" | "system";
/** accent family; undefined = Megumi, the default */
export type BlessPalette = "megumi" | "utaha" | "izumi" | "michiru" | "eriri" | "tomoya";

export const blessPalettes: { name: BlessPalette; color: string }[] = [
  { name: "megumi", color: "#e85078" },
  { name: "utaha", color: "#e03028" },
  { name: "izumi", color: "#4090d0" },
  { name: "michiru", color: "#b878b0" },
  { name: "eriri", color: "#c8e018" },
  { name: "tomoya", color: "#5870f8" },
];

const KEY = "bless-theme";
const PKEY = "bless-palette";

let theme = $state<BlessTheme>("system");
let palette = $state<BlessPalette>("megumi");
let systemDark = $state(false);
let booted = false;
let loaded = false;
let cleanupRoot: (() => void) | undefined;

/** light | dark | golden | system + palette; persisted, applied as data-theme / data-palette on <html> */
export function useTheme() {
  boot();
  return {
    get theme() {
      return theme;
    },
    set theme(t: BlessTheme) {
      theme = t;
      applyTheme(t);
    },
    get isDark() {
      return theme === "dark" || (theme === "system" && systemDark);
    },
    get palette() {
      return palette;
    },
    set palette(p: BlessPalette) {
      palette = p;
      applyPalette(p);
    },
    set(t: BlessTheme) {
      theme = t;
      applyTheme(t);
    },
    toggle() {
      const dark = theme === "dark" || (theme === "system" && systemDark);
      const next: BlessTheme = dark ? "light" : "dark";
      theme = next;
      applyTheme(next);
    },
    setPalette(p: BlessPalette | undefined) {
      const next: BlessPalette = p ?? "megumi";
      palette = next;
      applyPalette(next);
    },
  };
}

/** Reset theme state for isolated unit tests. */
export function resetThemeState() {
  cleanupRoot?.();
  cleanupRoot = undefined;
  booted = false;
  loaded = false;
  theme = "system";
  palette = "megumi";
  systemDark = false;
}

function boot() {
  if (booted || typeof window === "undefined") return;
  booted = true;
  queueMicrotask(() => {
    const saved = readStore(KEY) as BlessTheme | null;
    if (saved === "light" || saved === "dark" || saved === "golden" || saved === "system") {
      theme = saved;
    }
    const p = readStore(PKEY);
    if (p && blessPalettes.some((x) => x.name === p)) palette = p as BlessPalette;
    loaded = true;
    applyTheme(theme);
    applyPalette(palette);
  });
  const mql = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  systemDark = !!mql?.matches;
  const onChange = (e: MediaQueryListEvent) => {
    systemDark = e.matches;
  };
  mql?.addEventListener("change", onChange);
  cleanupRoot = $effect.root(() => {
    $effect(() => {
      applyTheme(theme);
    });
    $effect(() => {
      applyPalette(palette);
    });
    return () => {
      mql?.removeEventListener("change", onChange);
    };
  });
}

function applyTheme(t: BlessTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (t === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", t);
  if (!loaded) return;
  writeStore(KEY, t);
}

function applyPalette(p: BlessPalette) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const attr = p === "megumi" ? undefined : p;
  if (attr) root.setAttribute("data-palette", attr);
  else root.removeAttribute("data-palette");
  if (!loaded) return;
  if (attr) writeStore(PKEY, attr);
  else removeStore(PKEY);
}
