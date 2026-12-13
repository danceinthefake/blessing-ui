const state = $state({ items: [] });
let seq = 0;
const timers = new Map();
let paused = false;
/** BlessToaster calls these on pointer / focus enter and leave */
export function pauseToasts() {
    if (paused)
        return;
    paused = true;
    for (const r of timers.values()) {
        clearTimeout(r.t);
        r.left -= Date.now() - r.at;
    }
}
export function resumeToasts() {
    if (!paused)
        return;
    paused = false;
    for (const id of timers.keys())
        arm(id);
}
/** module-level toast store; BlessToaster renders it */
export function useToast() {
    function dismiss(id) {
        clearTimeout(timers.get(id)?.t);
        timers.delete(id);
        state.items = state.items.filter((t) => t.id !== id);
    }
    function toast(opts) {
        const o = typeof opts === "string" ? { title: opts } : opts;
        const item = { id: ++seq, duration: 4000, color: "text", ...o };
        state.items.push(item);
        if (item.duration) {
            timers.set(item.id, { left: item.duration, at: 0 });
            arm(item.id);
        }
        return item.id;
    }
    const helper = (color) => (opts) => toast({ ...(typeof opts === "string" ? { title: opts } : opts), color });
    function clear() {
        for (const r of timers.values())
            clearTimeout(r.t);
        timers.clear();
        paused = false;
        state.items = [];
    }
    return {
        toast,
        dismiss,
        get items() {
            return state.items;
        },
        success: helper("success"),
        error: helper("danger"),
        warning: helper("warning"),
        info: helper("info"),
        clear,
    };
}
export const toastState = state;
function arm(id) {
    const r = timers.get(id);
    if (!r || paused)
        return;
    r.at = Date.now();
    r.t = setTimeout(() => {
        timers.delete(id);
        state.items = state.items.filter((t) => t.id !== id);
    }, r.left);
}
