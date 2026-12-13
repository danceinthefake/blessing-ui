export type Placement = "top" | "bottom" | "left" | "right" | `${"top" | "bottom" | "left" | "right"}-${"start" | "end"}`;
export interface FloatingOptions {
    placement?: Placement;
    offset?: number;
    /** keep inside viewport by this padding */
    padding?: number;
    /** clamp inside this element's box instead of the viewport */
    boundary?: HTMLElement | null;
    /** size of the arrow element (px); enables arrowX / arrowY */
    arrow?: number;
    /** a part of the floating element sits on the edge that faces the anchor */
    facing?: boolean;
}
/**
 * Minimal fixed-position floating helper using CSS anchor positioning when supported,
 * falling back to viewport-clamped JS measurement with flip and arrow support.
 */
export declare function useFloating(getAnchor: () => HTMLElement | null | undefined, getFloating: () => HTMLElement | null | undefined, getActive: () => boolean, options?: FloatingOptions | (() => FloatingOptions)): {
    readonly x: number;
    readonly y: number;
    readonly side: "top" | "bottom" | "left" | "right";
    readonly arrowX: number;
    readonly arrowY: number;
    readonly style: Record<string, string>;
    readonly styleText: string;
    update: () => void;
};
