/** `arr` with the item at `from` moved to `to` (a copy). */
export declare function moveItem<T>(arr: readonly T[], from: number, to: number): T[];
/** Index of the rect whose centre is closest to the point; works for lists and grids alike. */
export declare function nearestIndex(rects: readonly DOMRect[], x: number, y: number): number;
export interface SortableMember {
    getRoot: () => HTMLElement | null | undefined;
    list: () => unknown[];
    set: (v: unknown[]) => void;
    getDrop: () => {
        index: number;
        after: boolean;
    } | null;
    setDrop: (v: {
        index: number;
        after: boolean;
    } | null) => void;
    vertical: () => boolean;
    label: () => string;
    adopt: (index: number) => void;
    focus: (index: number) => void;
    say: (message: string) => void;
}
/** Register a list in a group; returns the function that leaves it. */
export declare function joinGroup(name: string, m: SortableMember): () => void;
/** The lists of a group in document order. */
export declare function membersOf(name: string): SortableMember[];
/** Where a point would drop into a list. */
export declare function slotAt(m: SortableMember, x: number, y: number, selector?: string): {
    index: number;
    after: boolean;
};
/** Move the item at `index` of `from` into `to` at `at`; both lists are replaced, not mutated. */
export declare function transfer(from: SortableMember, index: number, to: SortableMember, at: number): unknown;
/** Remember every list of the group; the returned `restore` puts them all back. */
export declare function snapshotGroup(name: string): () => void;
export declare const restoreGroup: () => void;
export interface SortableGroup {
    name: () => string | undefined;
    self: SortableMember;
    onTransfer: (from: number, to: SortableMember, at: number) => void;
}
/** Pointer-drag reorder over children of `root` matching `selector`. */
export declare function useSortable(getRoot: () => HTMLElement | null | undefined, onMove: (from: number, to: number) => void, selector?: string, group?: SortableGroup): {
    readonly drag: number | null;
    readonly over: number | null;
    grab(i: number, e: PointerEvent): void;
    track(e: PointerEvent): void;
    drop(): void;
    cancel(): void;
};
