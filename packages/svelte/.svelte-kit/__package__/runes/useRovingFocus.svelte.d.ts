/**
 * WAI-ARIA toolbar keyboard: one tab stop, arrows move between controls in reading order,
 * Home and End jump to the ends.
 */
export declare function useRovingFocus(getEl: () => HTMLElement | undefined | null): void;
/** Svelte action form of roving focus for direct `use:rovingFocus` binding. */
export declare function rovingFocus(node: HTMLElement): {
    destroy: () => void;
};
