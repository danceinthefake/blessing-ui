<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessCompareProps {
    label?: string;
    orientation?: "horizontal" | "vertical";
    /** 0–100, how much of the "after" side is revealed */
    value?: number;
    class?: string;
    style?: string;
    onchange?: (value: number) => void;
    before?: Snippet;
    after?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessCompare.css";

  let {
    label = "Compare",
    orientation = "horizontal",
    value = $bindable(50),
    class: className = "",
    style = "",
    onchange,
    before,
    after,
    ...rest
  }: BlessCompareProps = $props();

  const mergedStyle = $derived(style ? `--_p:${value}%;${style}` : `--_p:${value}%`);

  function handleInput(e: Event) {
    const next = Number((e.currentTarget as HTMLInputElement).value);
    value = next;
    onchange?.(next);
  }
</script>

<div
  class={["bless-compare", `bless-compare--${orientation}`, className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
>
  <div class="bless-compare__before">{@render before?.()}</div>
  <div class="bless-compare__after">{@render after?.()}</div>
  <div class="bless-compare__handle" aria-hidden="true"></div>
  <input
    {value}
    type="range"
    min={0}
    max={100}
    class="bless-compare__range"
    aria-label={label}
    aria-valuetext="{value}% after"
    aria-orientation={orientation}
    oninput={handleInput}
  />
</div>
