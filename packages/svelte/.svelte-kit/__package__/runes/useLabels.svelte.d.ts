import type { BlessLabelPack } from "@blessing-ui/core/locales/types";
export type { BlessLabelPack };
export declare const blessLabelsKey: unique symbol;
type PackSource = BlessLabelPack | (() => BlessLabelPack);
/** Provide a label pack to every component below this one. Pass a getter to switch language at run time. */
export declare function provideLabels(pack: PackSource): void;
/**
 * Components: the pack's words for this component, read where the words are used so a change of
 * language updates the page. Order of precedence: the `labels` prop, then the pack, then the
 * English default.
 */
export declare function useLabelPack(name: string): () => Record<string, unknown>;
