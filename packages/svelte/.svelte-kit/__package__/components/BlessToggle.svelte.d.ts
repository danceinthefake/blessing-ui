import type { Snippet } from "svelte";
export interface BlessToggleProps {
    /** required inside a BlessToggleGroup */
    value?: string | number;
    pressed?: boolean;
    size?: "sm" | "md" | "lg";
    color?: "text" | "accent" | "danger";
    disabled?: boolean;
    label?: string;
    class?: string;
    onchange?: (pressed: boolean) => void;
    children?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessToggle.css";
declare const BlessToggle: import("svelte").Component<BlessToggleProps, {}, "pressed">;
type BlessToggle = ReturnType<typeof BlessToggle>;
export default BlessToggle;
