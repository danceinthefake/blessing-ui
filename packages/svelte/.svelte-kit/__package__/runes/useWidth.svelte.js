/** The width of an element, measured after mount, so the server and first client render agree. */
export function useWidth(getBox, initial = 640) {
    let width = $state(initial);
    $effect(() => {
        const el = getBox();
        if (!el)
            return;
        const read = () => {
            if (el.clientWidth)
                width = el.clientWidth;
        };
        read();
        if (typeof ResizeObserver !== "function")
            return;
        const ro = new ResizeObserver(read);
        ro.observe(el);
        return () => ro.disconnect();
    });
    return {
        get value() {
            return width;
        },
    };
}
