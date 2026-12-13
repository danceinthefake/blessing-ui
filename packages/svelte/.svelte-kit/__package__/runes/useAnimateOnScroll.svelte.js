import { reducedMotion } from "./useMedia.svelte";
/**
 * `visible` flips when the element enters the viewport. Under `prefers-reduced-motion: reduce`
 * it is true immediately on mount.
 */
export function useAnimateOnScroll(getEl, opts = {}) {
    let visible = $state(false);
    $effect(() => {
        const el = getEl();
        if (reducedMotion() || !el || typeof IntersectionObserver === "undefined") {
            visible = true;
            return;
        }
        const once = opts.once ?? true;
        const io = new IntersectionObserver(([e]) => {
            if (!e)
                return;
            if (e.isIntersecting) {
                visible = true;
                if (once)
                    io.disconnect();
            }
            else if (!once) {
                visible = false;
            }
        }, { threshold: opts.threshold ?? 0.15, rootMargin: opts.rootMargin });
        io.observe(el);
        return () => io.disconnect();
    });
    return {
        get visible() {
            return visible;
        },
    };
}
/** Svelte action setting `data-visible="true"` once the element enters the viewport. */
export function animateOnScroll(node, opts = {}) {
    if (reducedMotion() || typeof IntersectionObserver === "undefined") {
        node.dataset.visible = "true";
        return {};
    }
    const once = opts.once ?? true;
    const io = new IntersectionObserver(([e]) => {
        if (!e)
            return;
        if (e.isIntersecting) {
            node.dataset.visible = "true";
            if (once)
                io.disconnect();
        }
        else if (!once) {
            delete node.dataset.visible;
        }
    }, { threshold: opts.threshold ?? 0.15, rootMargin: opts.rootMargin });
    io.observe(node);
    return {
        destroy() {
            io.disconnect();
        },
    };
}
