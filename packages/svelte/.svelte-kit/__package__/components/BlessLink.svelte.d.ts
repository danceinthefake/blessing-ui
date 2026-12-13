import type { Snippet } from "svelte";
export interface BlessLinkProps {
    href: string;
    /** another site: opens in a new tab, with an arrow and screen-reader label */
    external?: boolean;
    /** muted text color for a footer or caption */
    muted?: boolean;
    labels?: Partial<{
        newTab: string;
    }>;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
}
import "@blessing-ui/core/styles/sr.css";
import "@blessing-ui/core/styles/components/BlessLink.css";
declare const BlessLink: import("svelte").Component<BlessLinkProps, {}, "">;
type BlessLink = ReturnType<typeof BlessLink>;
export default BlessLink;
