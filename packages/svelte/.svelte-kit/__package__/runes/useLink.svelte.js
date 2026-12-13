import { getContext, setContext } from "svelte";
export const blessLinkKey = Symbol("bless-link");
/** true for a same-app path the router should handle: starts with "/" or is a bare relative path */
export const isRouterHref = (href) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href);
/** Provide a custom router link component for all anchor-rendering components in this subtree. */
export function provideLink(component) {
    setContext(blessLinkKey, component);
}
/** resolves what to render for an href: the provided link component with `to`, or <a href> */
export function useLink() {
    let Link;
    try {
        Link = getContext(blessLinkKey);
    }
    catch {
        Link = undefined;
    }
    return (href, external, fallback = "a", download) => {
        if (!href)
            return { is: fallback, attrs: {} };
        if (Link && !external && download === undefined && isRouterHref(href)) {
            return { is: Link, attrs: { to: href } };
        }
        return {
            is: "a",
            attrs: {
                href,
                target: external ? "_blank" : undefined,
                rel: external ? "noopener" : undefined,
            },
        };
    };
}
