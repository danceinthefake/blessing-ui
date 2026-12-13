<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessGridProps {
    as?: string;
    /** the most columns. Alone, it is a fixed count */
    columns?: number;
    /** the narrowest a column can be, for example "16rem". With `columns`, the grid drops columns before they get narrower */
    min?: string;
    /** space token key */
    gap?: 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16;
    align?: "start" | "center" | "end" | "stretch";
    /** keep the empty columns of a row (auto-fill), so one item keeps the width of a column, for a list of cards. Off: the items stretch over the row (auto-fit) */
    fill?: boolean;
    class?: string;
    style?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessGrid.css";

  let {
    as = "div",
    columns,
    min,
    gap = 4,
    align = "stretch",
    fill = false,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessGridProps = $props();

  const space = $derived(`var(--bless-space-${gap})`);

  // minmax(0, 1fr), not 1fr: a wide child (a table, a long word) cannot push the grid wider than its box
  const template = $derived.by(() => {
    if (columns && !min) return `repeat(${columns}, minmax(0, 1fr))`;
    const narrowest = `min(${min ?? "16rem"}, 100%)`;
    const repeat = fill ? "auto-fill" : "auto-fit";
    if (!columns) return `repeat(${repeat}, minmax(${narrowest}, 1fr))`;
    // at most n columns: each is at least 1/n of the row, and never narrower than min
    return `repeat(${repeat}, minmax(max(${narrowest}, calc((100% - ${columns - 1} * ${space}) / ${columns})), 1fr))`;
  });

  const gridStyle = $derived(
    `grid-template-columns:${template};gap:${space};align-items:${align}`,
  );
  const mergedStyle = $derived(style ? `${gridStyle};${style}` : gridStyle);
</script>

<svelte:element
  this={as}
  class={["bless-grid", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
>
  {@render children?.()}
</svelte:element>
