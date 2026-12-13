import type { HTMLAttributes } from "svelte/elements";
export interface BlessDashProps extends HTMLAttributes<HTMLSpanElement> {
    color?: "text" | "muted" | "accent";
}
import "@blessing-ui/core/styles/components/BlessDash.css";
declare const BlessDash: import("svelte").Component<BlessDashProps, {}, "">;
type BlessDash = ReturnType<typeof BlessDash>;
export default BlessDash;
