import type { Snippet } from "svelte";
export interface BlessTextProps {
    as?: string;
    size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "headline" | "display";
    weight?: "thin" | "light" | "normal" | "bold";
    tracking?: "tight" | "normal" | "wide" | "wider";
    leading?: "none" | "tight" | "normal";
    /** shortcut for color="muted" */
    muted?: boolean;
    /** accent renders --bless-color-accent-text */
    color?: "text" | "muted" | "accent" | "danger";
    uppercase?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessText.css";
declare const BlessText: import("svelte").Component<BlessTextProps, {}, "">;
type BlessText = ReturnType<typeof BlessText>;
export default BlessText;
