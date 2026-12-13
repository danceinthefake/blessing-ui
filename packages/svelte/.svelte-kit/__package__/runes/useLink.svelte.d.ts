import { type Component } from "svelte";
export declare const blessLinkKey: unique symbol;
/** true for a same-app path the router should handle: starts with "/" or is a bare relative path */
export declare const isRouterHref: (href: string) => boolean;
export type BlessLinkComponent = Component<Record<string, unknown>>;
export type BlessLinkTag = {
    is: string | BlessLinkComponent;
    attrs: Record<string, unknown>;
};
/** Provide a custom router link component for all anchor-rendering components in this subtree. */
export declare function provideLink(component: BlessLinkComponent): void;
/** resolves what to render for an href: the provided link component with `to`, or <a href> */
export declare function useLink(): (href: string | undefined, external?: boolean, fallback?: string, download?: unknown) => BlessLinkTag;
