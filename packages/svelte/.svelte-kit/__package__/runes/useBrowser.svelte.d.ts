/** element size via ResizeObserver */
export declare function useResizeObserver(getEl: () => HTMLElement | null | undefined): {
    readonly width: number;
    readonly height: number;
};
/** Fullscreen API on an element (or the document) */
export declare function useFullscreen(getEl?: () => HTMLElement | null | undefined): {
    readonly active: boolean;
    enter: () => Promise<void>;
    exit: () => Promise<void> | undefined;
    toggle: () => Promise<void> | undefined;
};
/** document.visibilityState as a reactive getter */
export declare function useVisibility(): {
    readonly visible: boolean;
};
/** scroll position + direction of the window or an element */
export declare function useScroll(getEl?: () => HTMLElement | null | undefined): {
    readonly x: number;
    readonly y: number;
    readonly direction: "up" | "down" | null;
};
