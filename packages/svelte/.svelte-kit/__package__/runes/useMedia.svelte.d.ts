/** reactive matchMedia; defaults to the single Blessing breakpoint */
export declare function useMedia(query?: string): {
    readonly matches: boolean;
    readonly value: boolean;
};
/** true when the user asked for reduced motion (false outside a browser) */
export declare const reducedMotion: () => boolean;
/** "smooth" unless the user asked for reduced motion */
export declare const scrollBehavior: (b?: ScrollBehavior) => ScrollBehavior;
