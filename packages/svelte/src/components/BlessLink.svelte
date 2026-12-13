<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessLinkProps {
    href: string;
    /** another site: opens in a new tab, with an arrow and screen-reader label */
    external?: boolean;
    /** muted text color for a footer or caption */
    muted?: boolean;
    labels?: Partial<{ newTab: string }>;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessLink.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useLink } from "../runes/useLink.svelte";

  let {
    href,
    external = false,
    muted = false,
    labels,
    class: className = "",
    children,
    ...rest
  }: BlessLinkProps = $props();

  const pack = useLabelPack("BlessLink");
  const link = useLink();

  const text = $derived({ newTab: "opens in a new tab", ...pack(), ...labels });
  const tag = $derived(link(href, external, "a", rest.download));
  const classes = $derived(
    ["bless-link", muted ? "bless-link--muted" : "", className].filter(Boolean).join(" "),
  );
</script>

{#if typeof tag.is === "string"}
  <svelte:element this={tag.is} {...tag.attrs} class={classes} {...rest}>
    {@render children?.()}{#if external}<span class="bless-link__out" aria-hidden="true">↗</span
      ><span class="bless-sr"> ({text.newTab})</span>{/if}
  </svelte:element>
{:else}
  {@const Tag = tag.is}
  <Tag {...tag.attrs} class={classes} {...rest}>
    {@render children?.()}{#if external}<span class="bless-link__out" aria-hidden="true">↗</span
      ><span class="bless-sr"> ({text.newTab})</span>{/if}
  </Tag>
{/if}
