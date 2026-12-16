<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessNavItem {
    label: string;
    href: string;
    meta?: string;
    badge?: boolean | string;
    external?: boolean;
  }

  export interface BlessSidebarNavProps {
    items: BlessNavItem[];
    active?: string;
    label?: string;
    class?: string;
    onselect?: (item: BlessNavItem, event: MouseEvent) => void;
    item?: Snippet<[{ item: BlessNavItem }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLink } from "../runes/useLink.svelte";
  import BlessBadge from "./BlessBadge.svelte";
  import BlessDash from "./BlessDash.svelte";
  import "@blessing-ui/core/styles/components/BlessSidebarNav.css";

  let {
    items,
    active,
    label = "Main",
    class: className = "",
    onselect,
    item: itemSnippet,
    ...rest
  }: BlessSidebarNavProps = $props();

  const link = useLink();
</script>

<nav class={["bless-sidebar-nav", className].filter(Boolean).join(" ")} aria-label={label} {...rest}>
  <ul role="list" class="bless-sidebar-nav__list">
    {#each items as navItem (navItem.href)}
      {@const tag = link(navItem.href, navItem.external, "a")}
      <li class="bless-sidebar-nav__item">
        {#if typeof tag.is === "string"}
          <svelte:element
            this={tag.is}
            {...tag.attrs}
            class={[
              "bless-sidebar-nav__link",
              navItem.href === active ? "bless-sidebar-nav__link--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={navItem.href === active ? "page" : undefined}
            onclick={(e: MouseEvent) => onselect?.(navItem, e)}
          >
            {#if itemSnippet}
              {@render itemSnippet({ item: navItem })}
            {:else}
              <span class="bless-sidebar-nav__label">{navItem.label}</span>
              {#if navItem.meta || navItem.badge}
                <BlessDash />
                {#if navItem.meta}
                  <span class="bless-sidebar-nav__meta">{navItem.meta}</span>
                {/if}
                {#if navItem.badge}
                  <BlessBadge scaled>{navItem.badge === true ? "NEW!" : navItem.badge}</BlessBadge>
                {/if}
              {/if}
            {/if}
          </svelte:element>
        {:else}
          {@const Tag = tag.is}
          <Tag
            {...tag.attrs}
            class={[
              "bless-sidebar-nav__link",
              navItem.href === active ? "bless-sidebar-nav__link--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-current={navItem.href === active ? "page" : undefined}
            onclick={(e: MouseEvent) => onselect?.(navItem, e)}
          >
            {#if itemSnippet}
              {@render itemSnippet({ item: navItem })}
            {:else}
              <span class="bless-sidebar-nav__label">{navItem.label}</span>
              {#if navItem.meta || navItem.badge}
                <BlessDash />
                {#if navItem.meta}
                  <span class="bless-sidebar-nav__meta">{navItem.meta}</span>
                {/if}
                {#if navItem.badge}
                  <BlessBadge scaled>{navItem.badge === true ? "NEW!" : navItem.badge}</BlessBadge>
                {/if}
              {/if}
            {/if}
          </Tag>
        {/if}
      </li>
    {/each}
  </ul>
</nav>