<script module lang="ts">
  export interface BlessSuggestion {
    label: string;
    prompt?: string;
    icon?: string;
  }

  export interface BlessSuggestionsProps {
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
  import "@blessing-ui/core/styles/components/BlessSuggestions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";

  let {
    items,
    scroll = false,
    disabled = false,
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessSuggestionsProps = $props();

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
  class={["bless-stagger", "bless-suggestions", scroll ? "bless-suggestions--scroll" : "", className]
    .filter(Boolean)
    .join(" ")}
  aria-label={text.label}
  {...rest}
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