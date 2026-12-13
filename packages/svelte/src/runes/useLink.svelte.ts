import { getContext, setContext, type Component } from "svelte";

export const blessLinkKey = Symbol("bless-link");

/** true for a same-app path the router should handle: starts with "/" or is a bare relative path */
export const isRouterHref = (href: string) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href);

export type BlessLinkComponent = Component<Record<string, unknown>>;
export type BlessLinkTag = { is: string | BlessLinkComponent; attrs: Record<string, unknown> };

/** Provide a custom router link component for all anchor-rendering components in this subtree. */
export function provideLink(component: BlessLinkComponent) {
  setContext(blessLinkKey, component);
}

/** resolves what to render for an href: the provided link component with `to`, or <a href> */
export function useLink() {
  let Link: BlessLinkComponent | undefined;
  try {
    Link = getContext<BlessLinkComponent | undefined>(blessLinkKey);
  } catch {
    Link = undefined;
  }
  return (
    href: string | undefined,
    external?: boolean,
    fallback = "a",
    download?: unknown,
  ): BlessLinkTag => {
    if (!href) return { is: fallback, attrs: {} };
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
