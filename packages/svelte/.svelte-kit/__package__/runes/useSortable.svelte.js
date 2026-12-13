import { useAutoScroll } from "@blessing-ui/core/utils/useAutoScroll";
/** `arr` with the item at `from` moved to `to` (a copy). */
export function moveItem(arr, from, to) {
    const a = arr.slice();
    a.splice(to, 0, ...a.splice(from, 1));
    return a;
}
/** Index of the rect whose centre is closest to the point; works for lists and grids alike. */
export function nearestIndex(rects, x, y) {
    let best = 0;
    let min = Infinity;
    rects.forEach((r, i) => {
        const d = (r.left + r.width / 2 - x) ** 2 + (r.top + r.height / 2 - y) ** 2;
        if (d < min) {
            min = d;
            best = i;
        }
    });
    return best;
}
const groups = new Map();
let session = null;
/** Register a list in a group; returns the function that leaves it. */
export function joinGroup(name, m) {
    if (!groups.has(name))
        groups.set(name, new Set());
    groups.get(name).add(m);
    return () => {
        groups.get(name)?.delete(m);
        if (!groups.get(name)?.size)
            groups.delete(name);
    };
}
/** The lists of a group in document order. */
export function membersOf(name) {
    return [...(groups.get(name) ?? [])].sort((a, b) => {
        const x = a.getRoot();
        const y = b.getRoot();
        if (!x || !y)
            return 0;
        return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
}
/** Where a point would drop into a list. */
export function slotAt(m, x, y, selector = "[data-sortable-item]") {
    const els = Array.from(m.getRoot()?.querySelectorAll(selector) ?? []);
    if (!els.length)
        return { index: 0, after: false };
    const rects = els.map((el) => el.getBoundingClientRect());
    const index = nearestIndex(rects, x, y);
    const r = rects[index];
    const after = m.vertical() ? y > r.top + r.height / 2 : x > r.left + r.width / 2;
    return { index, after };
}
/** Move the item at `index` of `from` into `to` at `at`; both lists are replaced, not mutated. */
export function transfer(from, index, to, at) {
    const src = from.list().slice();
    const [item] = src.splice(index, 1);
    const dst = to.list().slice();
    dst.splice(at, 0, item);
    from.set(src);
    to.set(dst);
    return item;
}
/** Remember every list of the group; the returned `restore` puts them all back. */
export function snapshotGroup(name) {
    const snaps = membersOf(name).map((m) => [m, m.list().slice()]);
    session = () => snaps.forEach(([m, l]) => m.set(l));
    return session;
}
export const restoreGroup = () => {
    session?.();
    session = null;
};
/** Pointer-drag reorder over children of `root` matching `selector`. */
export function useSortable(getRoot, onMove, selector = "[data-sortable-item]", group) {
    let drag = $state(null);
    let over = $state(null);
    let at = { x: 0, y: 0 };
    const auto = useAutoScroll(() => null, () => place(at.x, at.y));
    $effect(() => () => auto.stop());
    const reset = () => {
        auto.stop();
        drag = null;
        over = null;
    };
    function place(x, y) {
        if (drag == null)
            return;
        const g = group?.name();
        if (g) {
            const others = membersOf(g).filter((m) => m !== group.self);
            others.forEach((m) => m.setDrop(null));
            const target = others.find((m) => {
                const r = m.getRoot()?.getBoundingClientRect();
                return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
            });
            if (target) {
                target.setDrop(slotAt(target, x, y, selector));
                over = null;
                return;
            }
        }
        const els = getRoot()?.querySelectorAll(selector) ?? [];
        over = nearestIndex(Array.from(els, (el) => el.getBoundingClientRect()), x, y);
    }
    return {
        get drag() {
            return drag;
        },
        get over() {
            return over;
        },
        grab(i, e) {
            if (e.button)
                return;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            drag = i;
            over = i;
            at = { x: e.clientX, y: e.clientY };
            auto.point(e.clientX, e.clientY);
            auto.start();
        },
        track(e) {
            at = { x: e.clientX, y: e.clientY };
            auto.point(e.clientX, e.clientY);
            place(e.clientX, e.clientY);
        },
        drop() {
            const g = group?.name();
            const others = g ? membersOf(g).filter((m) => m !== group.self) : [];
            const target = others.find((m) => m.getDrop());
            const dropInfo = target?.getDrop();
            if (drag != null && target && dropInfo) {
                group.onTransfer(drag, target, dropInfo.index + (dropInfo.after ? 1 : 0));
            }
            else if (drag != null && over != null && over !== drag) {
                onMove(drag, over);
            }
            others.forEach((m) => m.setDrop(null));
            reset();
        },
        cancel() {
            const g = group?.name();
            if (g)
                membersOf(g).forEach((m) => m.setDrop(null));
            reset();
        },
    };
}
