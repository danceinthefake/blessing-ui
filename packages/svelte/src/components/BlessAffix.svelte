<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessAffixProps {
    /** distance in px from the top edge where it sticks. The window scroll sets `stuck`. */
    offset?: number;
    stuck?: boolean;
    class?: string;
    style?: string;
    onchange?: (stuck: boolean) => void;
    children?: Snippet<[{ stuck: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessAffix.css";

  let {
    offset = 0,
    stuck = $bindable(false),
    class: className = "",
    style = "",
    onchange,
    children,
    ...rest
  }: BlessAffixProps = $props();

  // a 1px probe sits where the box rests: once it scrolls above the offset, the box is stuck
  let probe = $state<HTMLDivElement | undefined>();
  const mergedStyle = $derived(style ? `top:${offset}px;${style}` : `top:${offset}px`);

  $effect(() => {
    if (!probe || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const next = !entry.isIntersecting;
        stuck = next;
        onchange?.(next);
      },
      { rootMargin: `-${offset}px 0px 0px 0px` },
    );
    io.observe(probe);
    return () => io.disconnect();
  });
</script>

<div bind:this={probe} class="bless-affix__probe" aria-hidden="true"></div>
<div
  {...rest}
  class={["bless-affix", stuck ? "bless-affix--stuck" : "", className].filter(Boolean).join(" ")}
  style={mergedStyle}
>
  {@render children?.({ stuck })}
</div>
