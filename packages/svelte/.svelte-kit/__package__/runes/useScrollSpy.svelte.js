/**
 * Tracks which of the given sections is in view; `active` is its id.
 * The topmost intersecting section wins.
 */
export function useScrollSpy(targets, opts = {}) {
    let active = $state(undefined);
    const readTargets = () => (typeof targets === "function" ? targets() : targets);
    $effect(() => {
        if (typeof document === "undefined" || typeof IntersectionObserver === "undefined")
            return;
        const t = readTargets();
        const els = Array.isArray(t)
            ? t.map((id) => document.getElementById(id)).filter((e) => !!e)
            : t
                ? Array.from(document.querySelectorAll(t))
                : [];
        const visible = new Set();
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting)
                    visible.add(e.target);
                else
                    visible.delete(e.target);
            }
            const edge = opts.getRoot?.()?.getBoundingClientRect().top ?? 0;
            const dist = (el) => Math.abs(el.getBoundingClientRect().top - edge);
            const top = [...visible].sort((a, b) => dist(a) - dist(b))[0];
            if (top)
                active = top.id;
        }, { root: opts.getRoot?.(), rootMargin: opts.rootMargin ?? "0px 0px -60% 0px" });
        els.forEach((el) => io.observe(el));
        if (!els.some((el) => el.id === active))
            active = els[0]?.id;
        return () => io.disconnect();
    });
    return {
        get active() {
            return active;
        },
    };
}
