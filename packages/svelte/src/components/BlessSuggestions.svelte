<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSuggestion {
    label: string;
    prompt?: string;
    icon?: string;
  }

  export interface BlessSuggestionsProps extends BlessExpressionOptions {
    items: (string | BlessSuggestion)[];
    scroll?: boolean;
    disabled?: boolean;
    labels?: Partial<{ label: string }>;
    class?: string;
    onselect?: (prompt: string, item: BlessSuggestion) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSuggestions.css";

  let {
    expression,
    expressionMotion,
    items,
    scroll = false,
    disabled = false,
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessSuggestionsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSuggestions");
  const text = $derived({
    label: "Suggestions",
    ...(pack() as Partial<{ label: string }>),
    ...labels,
  });
  const list = $derived(items.map((it) => (typeof it === "string" ? { label: it } : it)));
</script>

<ul
  role="list"
  class={[
    "bless-stagger",
    "bless-suggestions",
    scroll ? "bless-suggestions--scroll" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  aria-label={text.label}
  {...rest}
  {...expressionFrame()}
>
  {#each list as it, i (i)}
    <li>
      <button
        type="button"
        class="bless-suggestions__chip"
        {disabled}
        onclick={() => onselect?.(it.prompt ?? it.label, it)}
      >
        {#if it.icon}
          <span class="bless-suggestions__icon" aria-hidden="true">{it.icon}</span>
        {/if}
        {it.label}
      </button>
    </li>
  {/each}
</ul>
