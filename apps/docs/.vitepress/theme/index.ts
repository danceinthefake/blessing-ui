import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { h, watch } from "vue";
import type { Theme } from "vitepress";
import "blessing-ui/style.css";
import Hosts from "../islands/Hosts.svelte?island";
import NavControls from "../islands/NavControls.svelte?island";
import { connectTheme } from "../islands/theme.svelte.ts";
import "./custom.css";
import Demo from "./Demo.vue";
import PropsTable from "./PropsTable.vue";
import BlockDemo from "./BlockDemo.vue";
import BlockFrame from "./BlockFrame.vue";
import HomeBrochure from "./HomeBrochure.vue";
import Eyecatch from "./Eyecatch.vue";
import ChapterCards from "./ChapterCards.vue";
import PageStrip from "./PageStrip.vue";

// The site opens in Daylight on a first visit. The head script in config.ts does this before the
// first paint of a built page; the dev server adds head scripts only after the app reads the
// setting, so the same default runs here too, when the theme loads and before the app starts.
try {
  if (typeof window !== "undefined" && !localStorage.getItem("vitepress-theme-appearance"))
    localStorage.setItem("vitepress-theme-appearance", "light");
} catch {}
// Firefox redraws text without its font while a late font slice loads. Warm primary faces once idle.
if (typeof document !== "undefined" && document.fonts)
  (window.requestIdleCallback ?? setTimeout)(() => {
    for (const w of [400, 500, 600, 700]) void document.fonts.load(`${w} 1em "Plus Jakarta Sans"`);
    void document.fonts.load('400 1em "Newsreader"');
  });

let themeConnected = false;

export default {
  extends: DefaultTheme,
  Layout() {
    // One theme across three moods (Daylight, Golden hour, Night) plus System: VitePress only
    // tracks light vs dark (`isDark`), so Night maps to `isDark = true`, and Daylight / Golden
    // hour map to `isDark = false`. `BlessThemeToggle mode="group"` in the nav drives all four.
    const { isDark, lang } = useData();
    if (typeof window !== "undefined" && !themeConnected) {
      themeConnected = true;
      watch(isDark, connectTheme(isDark));
    }
    return h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(Hosts),
      "doc-before": () => h(PageStrip),
      "nav-bar-content-after": () => h(NavControls, { lang: lang.value }),
      "nav-screen-content-after": () => h(NavControls, { lang: lang.value }),
    });
  },
  enhanceApp({ app, router }) {
    // Component and block pages are English only: the language switch on them points at
    // /id/components/… and /id/blocks/…, so send those to the English page. public/_redirects
    // does the same for a direct visit.
    router.onBeforeRouteChange = (to) => {
      const english = to.match(/^\/id(\/(components|blocks)\/.*)$/)?.[1];
      if (english) {
        router.go(english);
        return false;
      }
    };
    app.component("Demo", Demo);
    app.component("PropsTable", PropsTable);
    app.component("BlockDemo", BlockDemo);
    app.component("BlockFrame", BlockFrame);
    app.component("HomeBrochure", HomeBrochure);
    app.component("Eyecatch", Eyecatch);
    app.component("ChapterCards", ChapterCards);
  },
} satisfies Theme;
