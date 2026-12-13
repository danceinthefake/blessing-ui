export type SwipeDirection = "left" | "right" | "up" | "down";
export interface PanEvent {
    dx: number;
    dy: number;
    phase: "start" | "move" | "end" | "cancel";
    event: PointerEvent;
}
type ElGetter = () => HTMLElement | null | undefined;
/** Pointer-event pan: dx/dy from the press point, with pointer capture. */
export declare function usePan(getEl: ElGetter, onPan: (e: PanEvent) => void, opts?: {
    pointerTypes?: PointerEvent["pointerType"][];
}): void;
/** Fires once per gesture when release exceeds `threshold` px along the dominant axis. */
export declare function useSwipe(getEl: ElGetter, onSwipe: (dir: SwipeDirection, e: PanEvent) => void, opts?: {
    threshold?: number;
    axis?: "x" | "y" | "both";
}): {
    readonly direction: SwipeDirection | undefined;
};
/** Press and hold for `ms` without moving more than `tolerance` px. */
export declare function useLongPress(getEl: ElGetter, onHold: (e: PointerEvent) => void, opts?: {
    ms?: number;
    tolerance?: number;
}): {
    readonly pressing: boolean;
};
/** Fire `onRepeat` while held: once after `delay`, then every `interval`. */
export declare function useTouchRepeat(getEl: ElGetter, onRepeat: () => void, opts?: {
    delay?: number;
    interval?: number;
}): void;
export {};
