import { flushSync } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resetThemeState, useTheme } from "./useTheme.svelte";
import { pauseToasts, resumeToasts, useToast } from "./useToast.svelte";
import { useDialog } from "./useDialog.svelte";
import { useLoadingBar } from "./useLoadingBar.svelte";
import { useDataTable } from "./useDataTable.svelte";
import { moveItem } from "./useSortable.svelte";
import { portal } from "./portal";
import { joinIds } from "./useFieldId.svelte";
import { isRouterHref } from "./useLink.svelte";
import { reducedMotion, scrollBehavior } from "./useMedia.svelte";
afterEach(() => {
    resetThemeState();
    useToast().clear();
    useDialog().clear();
    useLoadingBar().reset();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-palette");
    localStorage.clear();
    vi.useRealTimers();
});
describe("Svelte 5 runes browser behavior (C3)", () => {
    it("useTheme persists theme and palette and defers initial restore to microtask", async () => {
        localStorage.setItem("bless-theme", "dark");
        localStorage.setItem("bless-palette", "utaha");
        const t = useTheme();
        expect(t.theme).toBe("system");
        await Promise.resolve();
        expect(t.theme).toBe("dark");
        expect(t.palette).toBe("utaha");
        expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
        expect(document.documentElement.getAttribute("data-palette")).toBe("utaha");
        t.toggle();
        expect(t.theme).toBe("light");
        expect(document.documentElement.getAttribute("data-theme")).toBe("light");
        t.setPalette(undefined);
        expect(t.palette).toBe("megumi");
        expect(document.documentElement.getAttribute("data-palette")).toBeNull();
    });
    it("useToast adds, pauses, resumes, and dismisses toasts cleanly", () => {
        vi.useFakeTimers();
        const t = useToast();
        const id = t.success({ title: "Saved", duration: 1000 });
        expect(t.items).toHaveLength(1);
        vi.advanceTimersByTime(400);
        pauseToasts();
        vi.advanceTimersByTime(2000);
        expect(t.items).toHaveLength(1);
        resumeToasts();
        vi.advanceTimersByTime(650);
        expect(t.items).toHaveLength(0);
        const sticky = t.toast({ title: "Sticky", duration: 0 });
        expect(t.items).toHaveLength(1);
        t.dismiss(sticky);
        expect(t.items).toHaveLength(0);
        expect(id).toBeGreaterThan(0);
    });
    it("useDialog opens and resolves with the close result", async () => {
        const d = useDialog();
        const p = d.open({ title: "Confirm", text: "Proceed?" });
        expect(d.items).toHaveLength(1);
        d.close(d.items[0].id, "ok");
        expect(await p).toBe("ok");
        expect(d.items).toHaveLength(0);
    });
    it("useLoadingBar tracks async promises and fades out cleanly", async () => {
        vi.useFakeTimers();
        const bar = useLoadingBar();
        await bar.track(Promise.resolve("done"));
        expect(bar.state.progress).toBe(100);
        vi.advanceTimersByTime(350);
        expect(bar.state.active).toBe(false);
        expect(bar.state.progress).toBe(0);
    });
    it("useDataTable filters, sorts, paginates, and selects rows reactively", () => {
        const rows = [
            { id: 1, name: "Charlie", score: 10 },
            { id: 2, name: "Alice", score: 30 },
            { id: 3, name: "Bob", score: 20 },
        ];
        let dt;
        const stop = $effect.root(() => {
            dt = useDataTable(rows, { rowKey: "id", pageSize: 2 });
        });
        expect(dt.pageCount).toBe(2);
        expect(dt.pageRows).toHaveLength(2);
        dt.sortBy("name");
        flushSync();
        expect(dt.pageRows.map((r) => r.name)).toEqual(["Alice", "Bob"]);
        dt.toggle(rows[1]);
        expect(dt.selectedRows.map((r) => r.id)).toEqual([2]);
        dt.state.query = "char";
        flushSync();
        expect(dt.filtered).toHaveLength(1);
        expect(dt.pageCount).toBe(1);
        stop();
    });
    it("portal mounts node into target and removes it on destroy", () => {
        const host = document.createElement("div");
        const node = document.createElement("span");
        document.body.append(host);
        const action = portal(node, host);
        expect(node.parentElement).toBe(host);
        action.destroy();
        expect(node.parentElement).toBeNull();
        host.remove();
    });
    it("pure rune helpers produce deterministic results", () => {
        expect(moveItem(["a", "b", "c"], 0, 2)).toEqual(["b", "c", "a"]);
        expect(joinIds("a", undefined, false, "b")).toBe("a b");
        expect(isRouterHref("/docs")).toBe(true);
        expect(isRouterHref("https://example.com")).toBe(false);
        expect(typeof reducedMotion()).toBe("boolean");
        expect(scrollBehavior()).toBe("smooth");
    });
});
