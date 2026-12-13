import { getContext, setContext } from "svelte";
export const blessLabelsKey = Symbol("bless-labels");
/** Provide a label pack to every component below this one. Pass a getter to switch language at run time. */
export function provideLabels(pack) {
    setContext(blessLabelsKey, pack);
}
/**
 * Components: the pack's words for this component, read where the words are used so a change of
 * language updates the page. Order of precedence: the `labels` prop, then the pack, then the
 * English default.
 */
export function useLabelPack(name) {
    let pack;
    try {
        pack = getContext(blessLabelsKey);
    }
    catch {
        pack = undefined;
    }
    return () => {
        if (!pack)
            return {};
        const resolved = typeof pack === "function" ? pack() : pack;
        return resolved[name] ?? {};
    };
}
