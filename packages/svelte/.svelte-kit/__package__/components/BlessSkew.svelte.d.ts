import type { Component, Snippet } from "svelte";
export interface BlessSkewProps {
    /** element or component to render */
    as?: string | Component<Record<string, unknown>>;
    /** fill: text | accent | danger | surface; `none` just leans */
    color?: "text" | "accent" | "danger" | "surface" | "none";
    /** a standalone label: label padding and type */
    label?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/components/BlessSkew.css";
declare const BlessSkew: Component<BlessSkewProps, {}, "">;
type BlessSkew = ReturnType<typeof BlessSkew>;
export default BlessSkew;
