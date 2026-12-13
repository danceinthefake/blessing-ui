/**
 * Tracks which of the given sections is in view; `active` is its id.
 * The topmost intersecting section wins.
 */
export declare function useScrollSpy(targets: string[] | string | (() => string[] | string), opts?: {
    rootMargin?: string;
    getRoot?: () => HTMLElement | undefined;
}): {
    readonly active: string | undefined;
};
