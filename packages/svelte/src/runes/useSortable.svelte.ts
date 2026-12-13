import { useAutoScroll } from "@blessing-ui/core/utils/useAutoScroll";

/** `arr` with the item at `from` moved to `to` (a copy). */
export function moveItem<T>(arr: readonly T[], from: number, to: number): T[] {
  const a = arr.slice();
  a.splice(to, 0, ...a.splice(from, 1));
  return a;
}

/** Index of the rect whose centre is closest to the point; works for lists and grids alike. */
export function nearestIndex(rects: readonly DOMRect[], x: number, y: number): number {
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

export interface SortableMember {
  getRoot: () => HTMLElement | null | undefined;
  list: () => unknown[];
  set: (v: unknown[]) => void;
  getDrop: () => { index: number; after: boolean } | null;
  setDrop: (v: { index: number; after: boolean } | null) => void;
  vertical: () => boolean;
  label: () => string;
  adopt: (index: number) => void;
  focus: (index: number) => void;
  say: (message: string) => void;
}

const groups = new Map<string, Set<SortableMember>>();
let session: (() => void) | null = null;

/** Register a list in a group; returns the function that leaves it. */
export function joinGroup(name: string, m: SortableMember): () => void {
  if (!groups.has(name)) groups.set(name, new Set());
  groups.get(name)!.add(m);
  return () => {
    groups.get(name)?.delete(m);
    if (!groups.get(name)?.size) groups.delete(name);
  };
}

/** The lists of a group in document order. */
export function membersOf(name: string): SortableMember[] {
  return [...(groups.get(name) ?? [])].sort((a, b) => {
    const x = a.getRoot();
    const y = b.getRoot();
    if (!x || !y) return 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
}

/** Where a point would drop into a list. */
export function slotAt(m: SortableMember, x: number, y: number, selector = "[data-sortable-item]") {
  const els = Array.from(m.getRoot()?.querySelectorAll<HTMLElement>(selector) ?? []);
  if (!els.length) return { index: 0, after: false };
  const rects = els.map((el) => el.getBoundingClientRect());
  const index = nearestIndex(rects, x, y);
  const r = rects[index]!;
  const after = m.vertical() ? y > r.top + r.height / 2 : x > r.left + r.width / 2;
  return { index, after };
}

/** Move the item at `index` of `from` into `to` at `at`; both lists are replaced, not mutated. */
export function transfer(from: SortableMember, index: number, to: SortableMember, at: number) {
  const src = from.list().slice();
  const [item] = src.splice(index, 1);
  const dst = to.list().slice();
  dst.splice(at, 0, item);
  from.set(src);
  to.set(dst);
  return item;
}

/** Remember every list of the group; the returned `restore` puts them all back. */
export function snapshotGroup(name: string) {
  const snaps = membersOf(name).map((m) => [m, m.list().slice()] as const);
  session = () => snaps.forEach(([m, l]) => m.set(l));
  return session;
}

export const restoreGroup = () => {
  session?.();
  session = null;
};

export interface SortableGroup {
  name: () => string | undefined;
  self: SortableMember;
  onTransfer: (from: number, to: SortableMember, at: number) => void;
}

/** Pointer-drag reorder over children of `root` matching `selector`. */
export function useSortable(
  getRoot: () => HTMLElement | null | undefined,
  onMove: (from: number, to: number) => void,
  selector = "[data-sortable-item]",
  group?: SortableGroup,
) {
  let drag = $state<number | null>(null);
  let over = $state<number | null>(null);
  let at = { x: 0, y: 0 };

  const auto = useAutoScroll(
    () => null,
    () => place(at.x, at.y),
  );
  $effect(() => () => auto.stop());

  const reset = () => {
    auto.stop();
    drag = null;
    over = null;
  };

  function place(x: number, y: number) {
    if (drag == null) return;
    const g = group?.name();
    if (g) {
      const others = membersOf(g).filter((m) => m !== group!.self);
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
    const els = getRoot()?.querySelectorAll<HTMLElement>(selector) ?? [];
    over = nearestIndex(
      Array.from(els, (el) => el.getBoundingClientRect()),
      x,
      y,
    );
  }

  return {
    get drag() {
      return drag;
    },
    get over() {
      return over;
    },
    grab(i: number, e: PointerEvent) {
      if (e.button) return;
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      drag = i;
      over = i;
      at = { x: e.clientX, y: e.clientY };
      auto.point(e.clientX, e.clientY);
      auto.start();
    },
    track(e: PointerEvent) {
      at = { x: e.clientX, y: e.clientY };
      auto.point(e.clientX, e.clientY);
      place(e.clientX, e.clientY);
    },
    drop() {
      const g = group?.name();
      const others = g ? membersOf(g).filter((m) => m !== group!.self) : [];
      const target = others.find((m) => m.getDrop());
      const dropInfo = target?.getDrop();
      if (drag != null && target && dropInfo) {
        group!.onTransfer(drag, target, dropInfo.index + (dropInfo.after ? 1 : 0));
      } else if (drag != null && over != null && over !== drag) {
        onMove(drag, over);
      }
      others.forEach((m) => m.setDrop(null));
      reset();
    },
    cancel() {
      const g = group?.name();
      if (g) membersOf(g).forEach((m) => m.setDrop(null));
      reset();
    },
  };
}
