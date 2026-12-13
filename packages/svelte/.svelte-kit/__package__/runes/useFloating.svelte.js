const AREA = {
    top: "top",
    "top-start": "top span-right",
    "top-end": "top span-left",
    bottom: "bottom",
    "bottom-start": "bottom span-right",
    "bottom-end": "bottom span-left",
    left: "left",
    "left-start": "left span-bottom",
    "left-end": "left span-top",
    right: "right",
    "right-start": "right span-bottom",
    "right-end": "right span-top",
};
const MARGIN = {
    top: "margin-bottom",
    bottom: "margin-top",
    left: "margin-right",
    right: "margin-left",
};
let anchorSeq = 0;
/**
 * Minimal fixed-position floating helper using CSS anchor positioning when supported,
 * falling back to viewport-clamped JS measurement with flip and arrow support.
 */
export function useFloating(getAnchor, getFloating, getActive, options = {}) {
    const opts = () => (typeof options === "function" ? options() : options);
    let x = $state(0);
    let y = $state(0);
    let side = $state("bottom");
    let arrowX = $state(0);
    let arrowY = $state(0);
    let supported = $state({ place: false, arrow: false });
    const name = `--bless-fl-${++anchorSeq}`;
    $effect(() => {
        const has = (p, v) => typeof CSS !== "undefined" && !!CSS.supports?.(p, v);
        supported = {
            place: has("position-try-fallbacks", "flip-block"),
            arrow: has("container-type", "anchored"),
        };
    });
    const native = $derived(supported.place &&
        (!(opts().arrow || opts().facing) || supported.arrow) &&
        typeof HTMLElement !== "undefined" &&
        getAnchor() instanceof HTMLElement &&
        !opts().boundary);
    $effect(() => {
        const on = native;
        const a = getAnchor();
        if (!on || typeof HTMLElement === "undefined" || !(a instanceof HTMLElement))
            return;
        const prev = a.style.getPropertyValue("anchor-name");
        a.style.setProperty("anchor-name", name);
        return () => {
            a.style.setProperty("anchor-name", prev);
        };
    });
    $effect(() => {
        if (native) {
            side = (opts().placement ?? "bottom").split("-")[0];
        }
    });
    const styleObj = $derived.by(() => {
        const placement = opts().placement ?? "bottom";
        const want = placement.split("-")[0];
        if (native) {
            return {
                "position-anchor": name,
                "position-area": AREA[placement],
                "position-try-fallbacks": want === "top" || want === "bottom"
                    ? "flip-block, flip-inline, flip-block flip-inline"
                    : "flip-inline, flip-block, flip-inline flip-block",
                [MARGIN[want]]: `${opts().offset ?? 8}px`,
                "--_ax": `${arrowX}px`,
                "--_ay": `${arrowY}px`,
            };
        }
        return {
            left: `${x}px`,
            top: `${y}px`,
            "--_ax": `${arrowX}px`,
            "--_ay": `${arrowY}px`,
        };
    });
    const styleText = $derived(Object.entries(styleObj)
        .map(([k, v]) => `${k}:${v}`)
        .join(";"));
    function compute() {
        const a = getAnchor();
        const f = getFloating();
        if (!a || !f)
            return;
        const aw = opts().arrow ?? 0;
        if (native) {
            if (!aw)
                return;
            const r = a.getBoundingClientRect();
            const fr = f.getBoundingClientRect();
            arrowX = Math.round(Math.min(Math.max(aw, r.left + r.width / 2 - fr.left), fr.width - aw));
            arrowY = Math.round(Math.min(Math.max(aw, r.top + r.height / 2 - fr.top), fr.height - aw));
            return;
        }
        const [want, align = "center"] = (opts().placement ?? "bottom").split("-");
        const off = opts().offset ?? 8;
        const pad = opts().padding ?? 8;
        const r = a.getBoundingClientRect();
        const fw = f.offsetWidth;
        const fh = f.offsetHeight;
        const b = opts().boundary?.getBoundingClientRect();
        const minX = (b?.left ?? 0) + pad;
        const maxX = (b?.right ?? window.innerWidth) - pad;
        const minY = (b?.top ?? 0) + pad;
        const maxY = (b?.bottom ?? window.innerHeight) - pad;
        const fits = (s) => s === "top"
            ? r.top - off - fh >= minY
            : s === "bottom"
                ? r.bottom + off + fh <= maxY
                : s === "left"
                    ? r.left - off - fw >= minX
                    : r.right + off + fw <= maxX;
        const opposite = { top: "bottom", bottom: "top", left: "right", right: "left" };
        const s = fits(want) || !fits(opposite[want]) ? want : opposite[want];
        side = s;
        let left;
        let top;
        if (s === "top" || s === "bottom") {
            top = s === "top" ? r.top - off - fh : r.bottom + off;
            left =
                align === "start" ? r.left : align === "end" ? r.right - fw : r.left + r.width / 2 - fw / 2;
            left = Math.min(Math.max(minX, left), maxX - fw);
        }
        else {
            left = s === "left" ? r.left - off - fw : r.right + off;
            top =
                align === "start" ? r.top : align === "end" ? r.bottom - fh : r.top + r.height / 2 - fh / 2;
            top = Math.min(Math.max(minY, top), maxY - fh);
        }
        x = Math.round(left);
        y = Math.round(top);
        if (aw) {
            arrowX = Math.round(Math.min(Math.max(aw, r.left + r.width / 2 - left), fw - aw));
            arrowY = Math.round(Math.min(Math.max(aw, r.top + r.height / 2 - top), fh - aw));
        }
    }
    $effect(() => {
        const on = getActive();
        const isNative = native;
        const fl = getFloating();
        if (!on || typeof window === "undefined")
            return;
        const raf = requestAnimationFrame(compute);
        if (!isNative) {
            window.addEventListener("scroll", compute, true);
            window.addEventListener("resize", compute);
        }
        let ro;
        if (fl && typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(() => compute());
            ro.observe(fl);
        }
        return () => {
            cancelAnimationFrame(raf);
            if (!isNative) {
                window.removeEventListener("scroll", compute, true);
                window.removeEventListener("resize", compute);
            }
            ro?.disconnect();
        };
    });
    return {
        get x() {
            return x;
        },
        get y() {
            return y;
        },
        get side() {
            return side;
        },
        get arrowX() {
            return arrowX;
        },
        get arrowY() {
            return arrowY;
        },
        get style() {
            return styleObj;
        },
        get styleText() {
            return styleText;
        },
        update: compute,
    };
}
