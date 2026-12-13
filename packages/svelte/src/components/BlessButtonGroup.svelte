<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessButtonGroupProps {
    orientation?: "horizontal" | "vertical";
    label?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessButtonGroup.css";

  let {
    orientation = "horizontal",
    label,
    class: className = "",
    children,
    ...rest
  }: BlessButtonGroupProps = $props();
</script>

<div
  class={["bless-button-group", "bless-lean", `bless-button-group--${orientation}`, className]
    .filter(Boolean)
    .join(" ")}
  role="group"
  aria-label={label}
  {...rest}
>
  {@render children?.()}
</div>
