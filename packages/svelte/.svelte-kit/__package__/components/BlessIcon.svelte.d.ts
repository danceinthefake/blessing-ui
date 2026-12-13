import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { BlessIconName } from "@blessing-ui/core/helpers/icons";
export interface BlessIconProps extends HTMLAttributes<HTMLSpanElement> {
    /** a built-in icon; without it, children holds your own SVG */
    name?: BlessIconName;
    /** token key (2xs..xl) or any CSS length */
    size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | (string & {});
    /** accessible name; omit for decorative */
    label?: string;
    children?: Snippet;
}
import "@blessing-ui/core/styles/components/BlessIcon.css";
declare const BlessIcon: import("svelte").Component<BlessIconProps, {}, "">;
type BlessIcon = ReturnType<typeof BlessIcon>;
export default BlessIcon;
