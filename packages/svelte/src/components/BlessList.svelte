<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessListProps {
    divided?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessList.css";

  let {
    divided = true,
    class: className = "",
    children,
    ...rest
  }: BlessListProps = $props();

  // role="list" on the <ul>: Safari drops list semantics from a list styled with list-style: none
</script>

<ul
  class={["bless-stagger", "bless-list", divided ? "bless-list--divided" : "", className]
    .filter(Boolean)
    .join(" ")}
  role="list"
  {...rest}
>
  {@render children?.()}
</ul>
