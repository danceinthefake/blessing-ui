<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCloudTag {
    label: string;
    weight: number;
    href?: string;
  }

  export interface BlessTagCloudProps extends BlessExpressionOptions {
    tags: BlessCloudTag[];
    min?: number;
    max?: number;
    sort?: "none" | "weight" | "label";
    label?: string;
    class?: string;
    onselect?: (tag: BlessCloudTag) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessTagCloud.css";

  let {
    expression,
    expressionMotion,
    tags,
    min = 0.75,
    max = 2,
    sort = "none",
    label = "Tags",
    class: className = "",
    onselect,
    ...rest
  }: BlessTagCloudProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const link = useLink();
  const list = $derived.by(() => {
    const t = [...tags];
    if (sort === "weight") t.sort((a, b) => b.weight - a.weight);
    if (sort === "label") t.sort((a, b) => a.label.localeCompare(b.label));
    return t;
  });

  function size(w: number) {
    const ws = tags.map((t) => t.weight);
    const lo = Math.min(...ws);
    const span = Math.max(...ws) - lo;
    const f = span ? (w - lo) / span : 0.5;
    return `${(min + f * (max - min)).toFixed(3)}rem`;
  }

  function tagStyle(w: number) {
    return `font-size: ${size(w)}`;
  }
</script>

<ul
  class={["bless-stagger", "bless-cloud", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {#each list as t (t.label)}
    {@const tag = link(t.href, undefined, "button")}
    <li>
      {#if typeof tag.is === "string"}
        <svelte:element
          this={tag.is}
          {...tag.attrs}
          class="bless-reference bless-cloud__tag"
          style={tagStyle(t.weight)}
          onclick={() => onselect?.(t)}
        >
          {t.label}
        </svelte:element>
      {:else}
        {@const Tag = tag.is}
        <Tag {...tag.attrs} class="bless-reference bless-cloud__tag" onclick={() => onselect?.(t)}>
          <span style={tagStyle(t.weight)}>{t.label}</span>
        </Tag>
      {/if}
    </li>
  {/each}
</ul>
