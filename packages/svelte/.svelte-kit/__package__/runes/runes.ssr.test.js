// @vitest-environment node
import { describe, expect, it } from "vitest";
import { resetThemeState, useTheme } from "./useTheme.svelte";
import { useToast } from "./useToast.svelte";
import { useDialog } from "./useDialog.svelte";
import { useLoadingBar } from "./useLoadingBar.svelte";
import { reducedMotion, scrollBehavior } from "./useMedia.svelte";
import { isRouterHref } from "./useLink.svelte";
import { joinIds } from "./useFieldId.svelte";
describe("Svelte 5 runes SSR safety contract (C3)", () => {
    it("runs without throwing when window and document are undefined", () => {
        expect(typeof window).toBe("undefined");
        resetThemeState();
        const theme = useTheme();
        expect(theme.theme).toBe("system");
        expect(theme.isDark).toBe(false);
        theme.set("dark");
        expect(theme.theme).toBe("dark");
        resetThemeState();
        const toast = useToast();
        expect(toast.items).toEqual([]);
        const dialog = useDialog();
        expect(dialog.items).toEqual([]);
        const bar = useLoadingBar();
        expect(bar.state.active).toBe(false);
        expect(reducedMotion()).toBe(false);
        expect(scrollBehavior()).toBe("smooth");
        expect(isRouterHref("/guide")).toBe(true);
        expect(joinIds("x", null, "y")).toBe("x y");
    });
});
