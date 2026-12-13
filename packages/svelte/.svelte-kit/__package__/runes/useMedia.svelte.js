/** reactive matchMedia; defaults to the single Blessing breakpoint */
export function useMedia(query = "(max-width: 800px)") {
    let matches = $state(false);
    $effect(() => {
        if (typeof window === "undefined" || typeof window.matchMedia !== "function")
            return;
        const mql = window.matchMedia(query);
        const update = () => {
            matches = mql.matches;
        };
        update();
        mql.addEventListener("change", update);
        return () => mql.removeEventListener("change", update);
    });
    return {
        get matches() {
            return matches;
        },
        get value() {
            return matches;
        },
    };
}
/** true when the user asked for reduced motion (false outside a browser) */
export const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
/** "smooth" unless the user asked for reduced motion */
export const scrollBehavior = (b = "smooth") => reducedMotion() ? "auto" : b;
