<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export type { BlessTreeNode };

  export interface BlessTreeProps extends BlessExpressionOptions {
    nodes: BlessTreeNode[];
    selected?: string;
    label?: string;
    class?: string;
    onselect?: (node: BlessTreeNode, path: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import BlessTreeItem from "./BlessTreeItem.svelte";
  import "@blessing-ui/core/styles/components/BlessTree.css";

  let {
    expression,
    expressionMotion,
    nodes,
    selected = $bindable<string | undefined>(),
    label = "Tree",
    class: className = "",
    onselect,
    ...rest
  }: BlessTreeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();

  const rows = () =>
    Array.from(root?.querySelectorAll<HTMLElement>(".bless-tree__row:not(:disabled)") ?? []).filter(
      (el) => el.offsetParent !== null,
    );

  function rove(current?: HTMLElement) {
    const all = Array.from(root?.querySelectorAll<HTMLElement>(".bless-tree__row") ?? []);
    const keep =
      (current && all.includes(current) && current) ||
      all.find((r) => r.classList.contains("bless-tree__row--selected")) ||
      all[0];
    for (const r of all) r.tabIndex = r === keep ? 0 : -1;
  }

  $effect(() => {
    if (!root) return;
    rove();
    return () => {};
  });

  $effect(() => {
    nodes;
    selected;
    if (root) {
      rove(root.querySelector<HTMLElement>(".bless-tree__row[tabindex='0']") ?? undefined);
    }
  });

  function onKey(e: KeyboardEvent) {
    const list = rows();
    const cur = (e.target as HTMLElement).closest<HTMLElement>(".bless-tree__row");
    const i = cur ? list.indexOf(cur) : -1;
    if (i < 0) return;
    const details = cur!.parentElement as HTMLDetailsElement | null;
    const isBranch = details?.tagName === "DETAILS";
    const focus = (el?: HTMLElement) => el && (e.preventDefault(), el.focus());
    switch (logicalKey(e)) {
      case "ArrowDown":
        return focus(list[i + 1]);
      case "ArrowUp":
        return focus(list[i - 1]);
      case "Home":
        return focus(list[0]);
      case "End":
        return focus(list.at(-1));
      case "ArrowRight":
        if (isBranch && !details!.open) (e.preventDefault(), (details!.open = true));
        else if (isBranch) focus(list[i + 1]);
        return;
      case "ArrowLeft":
        if (isBranch && details!.open) (e.preventDefault(), (details!.open = false));
        else
          focus(
            cur!
              .closest<HTMLElement>(".bless-tree__group")
              ?.parentElement?.querySelector<HTMLElement>(":scope > .bless-tree__row") ?? undefined,
          );
        return;
    }
  }

  function handleSelect(n: BlessTreeNode, p: string) {
    selected = n.id ?? p;
    onselect?.(n, p);
  }
</script>

<ul
  bind:this={root}
  class={["bless-tree", className].filter(Boolean).join(" ")}
  role="tree"
  aria-label={label}
  onkeydown={onKey}
  onfocusin={(e) => {
    rove((e.target as HTMLElement).closest<HTMLElement>(".bless-tree__row") ?? undefined);
  }}
  {...rest}
  {...expressionFrame()}
>
  {#each nodes as n, i (n.id ?? i)}
    <BlessTreeItem node={n} path={String(n.id ?? i)} {selected} level={1} onselect={handleSelect} />
  {/each}
</ul>
