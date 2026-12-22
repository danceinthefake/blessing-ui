<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessInfiniteScrollProps extends BlessExpressionOptions {
    disabled?: boolean;
    offset?: number;
    root?: HTMLElement | null;
    doneText?: string;
    loadingText?: string;
    labels?: Partial<{ more: string }>;
    onload?: (done: (finished?: boolean) => void) => void;
    class?: string;
    children?: Snippet;
    loading?: Snippet;
    done?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount, untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/components/BlessInfiniteScroll.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    disabled = false,
    offset = 200,
    root = null,
    doneText,
    loadingText = "Loading more",
    labels,
    onload,
    class: className = "",
    children,
    loading: loadingSlot,
    done: doneSlot,
    ...rest
  }: BlessInfiniteScrollProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInfiniteScroll");
  const text = $derived({
    more: "Load more",
    ...pack(),
    ...labels,
  });

  let sentinel = $state<HTMLElement | undefined>();
  let loading = $state(false);
  let finished = $state(false);
  let manual = $state(false);
  let io: IntersectionObserver | undefined;

  function fire() {
    if (loading || finished || disabled) return;
    loading = true;
    onload?.((end) => {
      loading = false;
      if (end) finished = true;
      requestAnimationFrame(() => io && sentinel && check());
    });
  }

  function check() {
    const r = sentinel?.getBoundingClientRect();
    const h = root ? root.getBoundingClientRect().bottom : window.innerHeight;
    if (r && r.top <= h + offset) fire();
  }

  onMount(() => {
    if (typeof IntersectionObserver === "undefined") {
      manual = true;
      return;
    }
    io = new IntersectionObserver(([e]) => e?.isIntersecting && fire(), {
      root: root ?? null,
      rootMargin: `0px 0px ${offset}px 0px`,
    });
    if (sentinel) io.observe(sentinel);
    return () => io?.disconnect();
  });

  // a change of `disabled` sets `finished` both ways, but the first value does not
  let shownDisabled = untrack(() => disabled);
  $effect(() => {
    const d = disabled;
    if (d === shownDisabled) return;
    shownDisabled = d;
    finished = d;
  });

  export function reset() {
    finished = false;
    loading = false;
  }
</script>

<div
  class={["bless-infinite", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
  <div bind:this={sentinel} class="bless-infinite__sentinel" aria-hidden="true"></div>
  <div class="bless-infinite__status" role="status" aria-live="polite">
    {#if loading}
      {#if loadingSlot}
        {@render loadingSlot()}
      {:else}
        <BlessSpinner size="sm" label="" />
        <span class="bless-infinite__sr bless-sr">{loadingText}</span>
      {/if}
    {:else if finished}
      {#if doneSlot}
        {@render doneSlot()}
      {:else}
        <span class="bless-infinite__done">{doneText ?? ""}</span>
      {/if}
    {/if}
  </div>
  {#if manual && !loading && !finished}
    <BlessButton variant="outline" size="sm" class="bless-infinite__more" onclick={fire}>
      {text.more}
    </BlessButton>
  {/if}
</div>
