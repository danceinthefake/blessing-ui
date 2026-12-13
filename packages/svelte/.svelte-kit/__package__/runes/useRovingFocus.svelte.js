import { logicalKey } from "@blessing-ui/core/utils/rtl";
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';
/**
 * WAI-ARIA toolbar keyboard: one tab stop, arrows move between controls in reading order,
 * Home and End jump to the ends.
 */
export function useRovingFocus(getEl) {
    $effect(() => {
        const root = getEl();
        if (!root)
            return;
        return attachRovingFocus(root);
    });
}
/** Svelte action form of roving focus for direct `use:rovingFocus` binding. */
export function rovingFocus(node) {
    const detach = attachRovingFocus(node);
    return { destroy: detach };
}
function attachRovingFocus(root) {
    const items = () => Array.from(root.querySelectorAll(FOCUSABLE));
    const setStop = (target) => {
        for (const i of items())
            i.tabIndex = i === target ? 0 : -1;
    };
    const init = () => {
        const list = items();
        if (!list.length)
            return;
        const stops = list.filter((i) => i.tabIndex === 0);
        if (stops.length !== 1)
            setStop(stops[0] ?? list[0]);
    };
    const onKey = (e) => {
        const list = items();
        const i = list.indexOf(document.activeElement);
        if (i < 0)
            return;
        const k = logicalKey(e);
        const t = e.target;
        if (t.matches?.("input:not([type=checkbox],[type=radio],[type=range],[type=button]), textarea")) {
            const start = (t.selectionStart ?? 0) === 0 && (t.selectionEnd ?? 0) === 0;
            const end = (t.selectionStart ?? 0) === t.value.length;
            if (e.key === "Home" || e.key === "End")
                return;
            if (e.key === "ArrowLeft" && !(getComputedStyle(t).direction === "rtl" ? end : start))
                return;
            if (e.key === "ArrowRight" && !(getComputedStyle(t).direction === "rtl" ? start : end)) {
                return;
            }
        }
        let next = -1;
        if (k === "ArrowRight")
            next = (i + 1) % list.length;
        else if (k === "ArrowLeft")
            next = (i - 1 + list.length) % list.length;
        else if (k === "Home")
            next = 0;
        else if (k === "End")
            next = list.length - 1;
        if (next < 0)
            return;
        e.preventDefault();
        setStop(list[next]);
        list[next].focus();
    };
    const onFocusin = (e) => {
        const t = e.target;
        if (items().includes(t))
            setStop(t);
    };
    init();
    root.addEventListener("keydown", onKey);
    root.addEventListener("focusin", onFocusin);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(init) : undefined;
    mo?.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["disabled"],
    });
    return () => {
        root.removeEventListener("keydown", onKey);
        root.removeEventListener("focusin", onFocusin);
        mo?.disconnect();
    };
}
