/** Move `node` into `target` (default `document.body`) on mount, and remove it on destroy. */
export function portal(node, target = "body") {
    function mount(nextTarget) {
        if (typeof document === "undefined")
            return;
        const host = typeof nextTarget === "string" ? document.querySelector(nextTarget) : nextTarget;
        if (host && node.parentElement !== host)
            host.appendChild(node);
    }
    mount(target);
    return {
        update(nextTarget = "body") {
            mount(nextTarget);
        },
        destroy() {
            node.remove();
        },
    };
}
