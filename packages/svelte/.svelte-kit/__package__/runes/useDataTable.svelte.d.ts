import { SvelteSet } from "svelte/reactivity";
export interface DataTableState {
    sortKey: string | null;
    sortDir: "asc" | "desc";
    page: number;
    pageSize: number;
    query: string;
    selected: SvelteSet<string | number>;
    hidden: SvelteSet<string>;
}
/**
 * Headless sort / filter / paginate / select controller backed by Svelte 5 runes.
 */
export declare function useDataTable<T extends Record<string, unknown>>(rows: T[] | (() => T[]), opts: {
    rowKey: keyof T & string;
    pageSize?: number;
    searchKeys?: (keyof T & string)[];
    server?: boolean;
    total?: number | (() => number);
}): {
    state: DataTableState;
    readonly filtered: T[];
    readonly sorted: T[];
    readonly pageRows: T[];
    readonly pageCount: number;
    keyOf: (r: T) => string | number;
    sortBy: (key: string) => void;
    toggle: (r: T) => void;
    togglePage: () => void;
    readonly allPageSelected: boolean;
    readonly somePageSelected: boolean;
    readonly selectedRows: T[];
    toggleColumn: (key: string) => void;
};
