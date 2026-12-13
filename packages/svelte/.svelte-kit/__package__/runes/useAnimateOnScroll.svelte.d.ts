export interface AnimateOnScrollOptions {
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
}
/**
 * `visible` flips when the element enters the viewport. Under `prefers-reduced-motion: reduce`
 * it is true immediately on mount.
 */
export declare function useAnimateOnScroll(getEl: () => HTMLElement | undefined | null, opts?: AnimateOnScrollOptions): {
    readonly visible: boolean;
};
/** Svelte action setting `data-visible="true"` once the element enters the viewport. */
export declare function animateOnScroll(node: HTMLElement, opts?: AnimateOnScrollOptions): {
    destroy?: undefined;
} | {
    destroy(): void;
};
