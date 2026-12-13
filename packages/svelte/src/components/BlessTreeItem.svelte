<script module lang="ts">
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export type { BlessTreeNode };

  export interface BlessTreeItemProps {
    node: BlessTreeNode;
    path: string;
    selected?: string;
    level: number;
    class?: string;
    onselect?: (node: BlessTreeNode, path: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLink } from "../runes/useLink.svelte";
  import BlessTreeItem from "./BlessTreeItem.svelte";

  let {
    node,
    path,
    selected,
    level,
    class: className = "",
    onselect,
    ...rest
  }: BlessTreeItemProps = $props();

  const link = useLink();
  const itemId = $derived(node.id ?? path);
  const leafTag = $derived(link(node.href, undefined, "button"));

  // a branch reports whether it is open; native <details> toggles it, so follow its toggle event
  let toggled = $state<boolean | null>(null);
  const expanded = $derived(toggled ?? Boolean(node.open));

  function handleSelect() {
    if (!node.disabled) onselect?.(node, itemId);
  }

  function onSummaryKeydown(e: KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSelect();
    }
  }

  function onLabelClick(e: MouseEvent) {
    e.preventDefault();
    handleSelect();
  }
</script>

<li
  class={["bless-tree__item", className].filter(Boolean).join(" ")}
  role="treeitem"
  aria-selected={selected === itemId}
  aria-level={level}
  aria-disabled={node.disabled || undefined}
  aria-expanded={node.children?.length ? expanded : undefined}
  {...rest}
>
  {#if node.children?.length}
    <details
      class="bless-tree__branch"
      open={node.open}
      ontoggle={(e) => {
        toggled = e.currentTarget.open;
      }}
    >
      <!-- Enter picks a branch like a click on its label (→ / ← and Space open and close it) -->
      <summary
        class={["bless-tree__row", selected === itemId ? "bless-tree__row--selected" : ""]
          .filter(Boolean)
          .join(" ")}
        onkeydown={onSummaryKeydown}
      >
        <span class="bless-tree__chevron" aria-hidden="true">›</span>
        {#if node.icon}
          <span class="bless-tree__icon" aria-hidden="true">{node.icon}</span>
        {/if}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span class="bless-tree__label" onclick={onLabelClick}>{node.label}</span>
      </summary>
      <ul class="bless-tree__group" role="group">
        {#each node.children as c, i (c.id ?? i)}
          <BlessTreeItem
            node={c}
            path={`${path}/${c.id ?? i}`}
            {selected}
            level={level + 1}
            {onselect}
          />
        {/each}
      </ul>
    </details>
  {:else if typeof leafTag.is === "string" && !node.href}
    <button
      type="button"
      {...leafTag.attrs}
      class={[
        "bless-tree__row",
        "bless-tree__row--leaf",
        selected === itemId ? "bless-tree__row--selected" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={node.disabled}
      onclick={handleSelect}
    >
      {#if node.icon}
        <span class="bless-tree__icon" aria-hidden="true">{node.icon}</span>
      {/if}
      <span class="bless-tree__label">{node.label}</span>
    </button>
  {:else if typeof leafTag.is === "string"}
    <svelte:element
      this={leafTag.is}
      {...leafTag.attrs}
      class={[
        "bless-tree__row",
        "bless-tree__row--leaf",
        selected === itemId ? "bless-tree__row--selected" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onclick={handleSelect}
    >
      {#if node.icon}
        <span class="bless-tree__icon" aria-hidden="true">{node.icon}</span>
      {/if}
      <span class="bless-tree__label">{node.label}</span>
    </svelte:element>
  {:else}
    {@const LeafTag = leafTag.is}
    <LeafTag
      {...leafTag.attrs}
      type={node.href ? undefined : "button"}
      class={[
        "bless-tree__row",
        "bless-tree__row--leaf",
        selected === itemId ? "bless-tree__row--selected" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={node.href ? undefined : node.disabled}
      onclick={handleSelect}
    >
      {#if node.icon}
        <span class="bless-tree__icon" aria-hidden="true">{node.icon}</span>
      {/if}
      <span class="bless-tree__label">{node.label}</span>
    </LeafTag>
  {/if}
</li>
