import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
export interface BlessBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    color?: "badge" | "accent" | "danger" | "warning" | "success" | "info" | "text";
    /** shrink to 0.86 next to a nav item; off by default */
    scaled?: boolean;
    /** soft: tinted wash; solid: full fill; outline: 1px quiet role tag */
    variant?: "soft" | "solid" | "outline";
    children?: Snippet;
}
import "@blessing-ui/core/styles/components/BlessBadge.css";
declare const BlessBadge: import("svelte").Component<BlessBadgeProps, {}, "">;
type BlessBadge = ReturnType<typeof BlessBadge>;
export default BlessBadge;
