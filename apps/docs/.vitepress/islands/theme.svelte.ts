// Keeps the VitePress dark flag and the Bless mood in step. VitePress knows only light and dark,
// so Night maps to dark, and Daylight and Golden hour map to light.
import { useTheme } from "blessing-ui";

export function connectTheme(dark: { value: boolean }) {
  let savedBless: string | null = null;
  try {
    savedBless = localStorage.getItem("bless-theme");
  } catch {}
  const bless = useTheme(); // also boots the saved palette, including full-page demos
  document.documentElement.classList.add("bless-booting");
  queueMicrotask(() => {
    let savedVp: string | null = null;
    try {
      savedVp = localStorage.getItem("vitepress-theme-appearance");
    } catch {}
    if (
      savedBless === "golden" ||
      savedBless === "dark" ||
      savedBless === "light" ||
      savedBless === "system"
    ) {
      bless.set(savedBless);
    } else {
      bless.set(
        savedVp === "dark" || savedVp === "light"
          ? savedVp
          : savedVp === "auto"
            ? "system"
            : "light",
      );
    }
    dark.value = bless.isDark;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.documentElement.classList.remove("bless-booting")),
    );
    $effect.root(() => {
      $effect(() => {
        const d = bless.isDark;
        if (d !== dark.value) dark.value = d;
      });
    });
  });
  // A page that unloads can get a late color-scheme change (Chromium sends one during navigation).
  // VitePress then follows the system, and the saved mood must not change because of it.
  let leaving = false;
  addEventListener("beforeunload", () => (leaving = true));
  addEventListener("pagehide", () => (leaving = true));
  addEventListener("pageshow", () => (leaving = false));
  return (d: boolean) => {
    if (leaving) return;
    if (d && !bless.isDark) bless.set("dark");
    else if (!d && bless.isDark) bless.set("light");
  };
}
