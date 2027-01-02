<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessReadMoreLabels {
    more: string;
    less: string;
  }

  export interface BlessReadMoreProps extends BlessExpressionOptions {
    lines?: number;
    open?: boolean;
    labels?: Partial<BlessReadMoreLabels>;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessReadMore.css";

  let {
    expression,
    expressionMotion,
    lines = 3,
    open = $bindable(false),
    labels,
    children,
    class: className = "",
    ...rest
  }: BlessReadMoreProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReadMore");
  const text = $derived<BlessReadMoreLabels>({
    more: "Read more",
    less: "Show less",
    ...(pack() as Partial<BlessReadMoreLabels>),
    ...labels,
  });

  const uid = $props.id();
  let content = $state<HTMLElement | undefined>();
  let cut = $state(false);

  function measure() {
    const el = content;
    if (el && !open) cut = el.scrollHeight > el.clientHeight + 1;
  }

  // After a long text folds, its button can be above the screen.
  async function toggle(e: MouseEvent) {
    const button = e.currentTarget as HTMLElement;
    open = !open;
    await tick();
    if (!open) button.scrollIntoView?.({ block: "nearest" });
  }

  $effect(() => {
    measure();
    lines;
    open;
  });

  $effect(() => {
    const el = content;
    if (typeof ResizeObserver === "undefined" || !el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });
</script>

<div
  class={["bless-readmore", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div
    id={`${uid}-text`}
    bind:this={content}
    class={["bless-readmore__text", !open ? "bless-readmore__text--cut" : ""]
      .filter(Boolean)
      .join(" ")}
    style={`--_lines: ${lines}`}
  >
    {@render children?.()}
  </div>
  {#if cut || open}
    <button
      type="button"
      class="bless-hit bless-readmore__toggle"
      aria-expanded={open}
      aria-controls={`${uid}-text`}
      onclick={toggle}
    >
      {open ? text.less : text.more}
    </button>
  {/if}
</div>
