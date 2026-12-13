/** Pointer-event pan: dx/dy from the press point, with pointer capture. */
export function usePan(getEl, onPan, opts = {}) {
    $effect(() => {
        const t = getEl();
        if (!t)
            return;
        let start = null;
        const ok = (e) => !opts.pointerTypes || opts.pointerTypes.includes(e.pointerType);
        const down = (e) => {
            if (!ok(e) || e.button)
                return;
            start = { x: e.clientX, y: e.clientY, id: e.pointerId };
            e.currentTarget.setPointerCapture?.(e.pointerId);
            onPan({ dx: 0, dy: 0, phase: "start", event: e });
        };
        const move = (e) => {
            if (!start || e.pointerId !== start.id)
                return;
            onPan({ dx: e.clientX - start.x, dy: e.clientY - start.y, phase: "move", event: e });
        };
        const finish = (phase) => (e) => {
            if (!start || e.pointerId !== start.id)
                return;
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
export function useSwipe(getEl, onSwipe, opts = {}) {
    let direction = $state(undefined);
    const th = opts.threshold ?? 40;
    usePan(getEl, (e) => {
        if (e.phase !== "end")
            return;
        const ax = Math.abs(e.dx);
        const ay = Math.abs(e.dy);
        const horiz = ax >= ay;
        if ((opts.axis === "x" && !horiz) || (opts.axis === "y" && horiz))
            return;
        if (Math.max(ax, ay) < th)
            return;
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
export function useLongPress(getEl, onHold, opts = {}) {
    let pressing = $state(false);
    let timer;
    usePan(getEl, (e) => {
        if (e.phase === "start") {
            pressing = true;
            timer = setTimeout(() => {
                if (pressing)
                    onHold(e.event);
                pressing = false;
            }, opts.ms ?? 500);
        }
        else if (e.phase === "move") {
            if (Math.hypot(e.dx, e.dy) > (opts.tolerance ?? 8)) {
                pressing = false;
                clearTimeout(timer);
            }
        }
        else {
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
export function useTouchRepeat(getEl, onRepeat, opts = {}) {
    let t;
    let i;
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
        }
        else if (e.phase !== "move") {
            stop();
        }
    });
    $effect(() => stop);
}
