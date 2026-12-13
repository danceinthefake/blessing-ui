import type { Snippet } from "svelte";
export interface BlessButtonProps {
    variant?: "solid" | "outline" | "ghost";
    color?: "text" | "accent" | "danger";
    size?: "sm" | "md" | "lg";
    /** renders <a> when set */
    href?: string;
    disabled?: boolean;
    loading?: boolean;
    type?: "button" | "submit" | "reset";
    /** full width of its container */
    block?: boolean;
    /** icon-only: equal padding all round */
    icon?: boolean;
    class?: string;
    onclick?: (e: MouseEvent) => void;
    prefix?: Snippet;
    children?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessButton.css";
declare const BlessButton: import("svelte").Component<BlessButtonProps, {}, "">;
type BlessButton = ReturnType<typeof BlessButton>;
export default BlessButton;
