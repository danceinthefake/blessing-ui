export type SwipeDirection = "left" | "right" | "up" | "down";

export interface PanEvent {
  dx: number;
  dy: number;
  phase: "start" | "move" | "end" | "cancel";
  event: PointerEvent;
}

type ElGetter = () => HTMLElement | null | undefined;

/** Pointer-event pan: dx/dy from the press point, with pointer capture. */
export function usePan(
  getEl: ElGetter,
  onPan: (e: PanEvent) => void,
  opts: { pointerTypes?: PointerEvent["pointerType"][] } = {},
) {
  $effect(() => {
    const t = getEl();
    if (!t) return;
    let start: { x: number; y: number; id: number } | null = null;
    const ok = (e: PointerEvent) => !opts.pointerTypes || opts.pointerTypes.includes(e.pointerType);
    const down = (e: PointerEvent) => {
      if (!ok(e) || e.button) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      onPan({ dx: 0, dy: 0, phase: "start", event: e });
    };
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      onPan({ dx: e.clientX - start.x, dy: e.clientY - start.y, phase: "move", event: e });
    };
    const finish = (phase: "end" | "cancel") => (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      onPan({ dx: e.clientX - start.x, dy: e.clientY - start.y, phase, event: e });
      start = null;
    };
    const end = finish("end");
    const cancel = finish("cancel");
    t.addEventListener("pointerdown", down);
    t.addEventListener("pointermove", move);
    t.addEventListener("pointerup", end);
    t.addEventListener("pointercancel", cancel);
    return () => {
      t.removeEventListener("pointerdown", down);
      t.removeEventListener("pointermove", move);
      t.removeEventListener("pointerup", end);
      t.removeEventListener("pointercancel", cancel);
    };
  });
}

/** Fires once per gesture when release exceeds `threshold` px along the dominant axis. */
export function useSwipe(
  getEl: ElGetter,
  onSwipe: (dir: SwipeDirection, e: PanEvent) => void,
  opts: { threshold?: number; axis?: "x" | "y" | "both" } = {},
) {
  let direction = $state<SwipeDirection | undefined>(undefined);
  const th = opts.threshold ?? 40;
  usePan(getEl, (e) => {
    if (e.phase !== "end") return;
    const ax = Math.abs(e.dx);
    const ay = Math.abs(e.dy);
    const horiz = ax >= ay;
    if ((opts.axis === "x" && !horiz) || (opts.axis === "y" && horiz)) return;
    if (Math.max(ax, ay) < th) return;
    direction = horiz ? (e.dx > 0 ? "right" : "left") : e.dy > 0 ? "down" : "up";
    onSwipe(direction, e);
  });
  return {
    get direction() {
      return direction;
    },
  };
}

/** Press and hold for `ms` without moving more than `tolerance` px. */
export function useLongPress(
  getEl: ElGetter,
  onHold: (e: PointerEvent) => void,
  opts: { ms?: number; tolerance?: number } = {},
) {
  let pressing = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  usePan(getEl, (e) => {
    if (e.phase === "start") {
      pressing = true;
      timer = setTimeout(() => {
        if (pressing) onHold(e.event);
        pressing = false;
      }, opts.ms ?? 500);
    } else if (e.phase === "move") {
      if (Math.hypot(e.dx, e.dy) > (opts.tolerance ?? 8)) {
        pressing = false;
        clearTimeout(timer);
      }
    } else {
      pressing = false;
      clearTimeout(timer);
    }
  });
  $effect(() => () => clearTimeout(timer));
  return {
    get pressing() {
      return pressing;
    },
  };
}

/** Fire `onRepeat` while held: once after `delay`, then every `interval`. */
export function useTouchRepeat(
  getEl: ElGetter,
  onRepeat: () => void,
  opts: { delay?: number; interval?: number } = {},
) {
  let t: ReturnType<typeof setTimeout> | undefined;
  let i: ReturnType<typeof setInterval> | undefined;
  const stop = () => {
    clearTimeout(t);
    clearInterval(i);
  };
  usePan(getEl, (e) => {
    if (e.phase === "start") {
      onRepeat();
      t = setTimeout(() => {
        i = setInterval(onRepeat, opts.interval ?? 100);
      }, opts.delay ?? 400);
    } else if (e.phase !== "move") {
      stop();
    }
  });
  $effect(() => stop);
}
