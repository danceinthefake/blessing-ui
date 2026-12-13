import { getContext, setContext } from "svelte";
import type { BlessLabelPack } from "@blessing-ui/core/locales/types";

export type { BlessLabelPack };

export const blessLabelsKey = Symbol("bless-labels");

type PackSource = BlessLabelPack | (() => BlessLabelPack);

/** Provide a label pack to every component below this one. Pass a getter to switch language at run time. */
export function provideLabels(pack: PackSource) {
  setContext<PackSource>(blessLabelsKey, pack);
}

/**
 * Components: the pack's words for this component, read where the words are used so a change of
 * language updates the page. Order of precedence: the `labels` prop, then the pack, then the
 * English default.
 */
export function useLabelPack(name: string) {
  let pack: PackSource | undefined;
  try {
    pack = getContext<PackSource | undefined>(blessLabelsKey);
  } catch {
    pack = undefined;
  }
  return (): Record<string, unknown> => {
    if (!pack) return {};
    const resolved = typeof pack === "function" ? pack() : pack;
    return resolved[name] ?? {};
  };
}
