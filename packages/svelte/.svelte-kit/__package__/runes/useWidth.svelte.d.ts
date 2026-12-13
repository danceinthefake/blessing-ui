/** The width of an element, measured after mount, so the server and first client render agree. */
export declare function useWidth(getBox: () => HTMLElement | undefined | null, initial?: number): {
    readonly value: number;
};
