/** Move `node` into `target` (default `document.body`) on mount, and remove it on destroy. */
export declare function portal(node: HTMLElement, target?: HTMLElement | string): {
    update(nextTarget?: HTMLElement | string): void;
    destroy(): void;
};
