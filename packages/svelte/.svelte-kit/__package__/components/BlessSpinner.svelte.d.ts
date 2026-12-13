import type { HTMLAttributes } from "svelte/elements";
export interface BlessSpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    size?: "sm" | "md" | "lg";
    color?: "text" | "accent" | "current";
    /** screen-reader text (role=status); "" when a parent already announces */
    label?: string;
}
import "@blessing-ui/core/styles/components/BlessSpinner.css";
declare const BlessSpinner: import("svelte").Component<BlessSpinnerProps, {}, "">;
type BlessSpinner = ReturnType<typeof BlessSpinner>;
export default BlessSpinner;
