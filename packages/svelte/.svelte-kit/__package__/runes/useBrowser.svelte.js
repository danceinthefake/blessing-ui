/** element size via ResizeObserver */
export function useResizeObserver(getEl) {
    let width = $state(0);
    let height = $state(0);
    $effect(() => {
        const el = getEl();
        if (!el || typeof ResizeObserver === "undefined")
            return;
        const ro = new ResizeObserver(([e]) => {
            if (!e)
                return;
            width = e.contentRect.width;
            height = e.contentRect.height;
        });
        ro.observe(el);
        return () => ro.disconnect();
    });
    return {
        get width() {
            return width;
        },
        get height() {
            return height;
        },
    };
}
/** Fullscreen API on an element (or the document) */
export function useFullscreen(getEl) {
    let active = $state(false);
    $effect(() => {
        if (typeof document === "undefined")
            return;
        const sync = () => {
            active = !!document.fullscreenElement;
        };
        sync();
        document.addEventListener("fullscreenchange", sync);
        return () => document.removeEventListener("fullscreenchange", sync);
    });
    const enter = () => (getEl?.() ?? document.documentElement).requestFullscreen?.();
    const exit = () => (document.fullscreenElement ? document.exitFullscreen() : undefined);
    const toggle = () => (active ? exit() : enter());
    return {
        get active() {
            return active;
        },
        enter,
        exit,
        toggle,
    };
}
/** document.visibilityState as a reactive getter */
export function useVisibility() {
    let visible = $state(true);
    $effect(() => {
        if (typeof document === "undefined")
            return;
        const sync = () => {
            visible = document.visibilityState === "visible";
        };
        sync();
        document.addEventListener("visibilitychange", sync);
        return () => document.removeEventListener("visibilitychange", sync);
    });
    return {
        get visible() {
            return visible;
        },
    };
}
/** scroll position + direction of the window or an element */
export function useScroll(getEl) {
    let x = $state(0);
    let y = $state(0);
    let direction = $state(null);
    let last = 0;
    $effect(() => {
        if (typeof window === "undefined")
            return;
        const target = getEl?.() ?? window;
        const read = () => {
            const t = getEl?.();
            x = t ? t.scrollLeft : window.scrollX;
            y = t ? t.scrollTop : window.scrollY;
            direction = y > last ? "down" : y < last ? "up" : direction;
            last = y;
        };
        read();
        target.addEventListener("scroll", read, { passive: true });
        return () => target.removeEventListener("scroll", read);
    });
    return {
        get x() {
            return x;
        },
        get y() {
            return y;
        },
        get direction() {
            return direction;
        },
    };
}
