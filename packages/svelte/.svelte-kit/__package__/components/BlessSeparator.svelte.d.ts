export interface BlessSeparatorProps {
    orientation?: "horizontal" | "vertical";
    /** purely visual (aria-hidden) vs semantic <hr> */
    decorative?: boolean;
    color?: "border" | "rule" | "accent";
    /** optional centered label */
    label?: string;
    class?: string;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessSeparator.css";
declare const BlessSeparator: import("svelte").Component<BlessSeparatorProps, {}, "">;
type BlessSeparator = ReturnType<typeof BlessSeparator>;
export default BlessSeparator;
