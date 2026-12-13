/** reactive location.hash (without '#') */
export function useHash() {
    let hash = $state("");
    $effect(() => {
        if (typeof window === "undefined")
            return;
        const read = () => {
            hash = decodeURIComponent(location.hash.slice(1));
        };
        read();
        window.addEventListener("hashchange", read);
        return () => window.removeEventListener("hashchange", read);
    });
    return {
        get value() {
            return hash;
        },
        set value(next) {
            hash = next;
            if (typeof window !== "undefined")
                location.hash = next ? `#${encodeURIComponent(next)}` : "";
        },
    };
}
