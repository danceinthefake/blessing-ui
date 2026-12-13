<script module lang="ts">
  export interface BlessTypingIndicatorProps {
    names: string[];
    labels?: Partial<{
      one: (name: string) => string;
      two: (a: string, b: string) => string;
      many: (name: string, more: number) => string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessTypingIndicator.css";
  import { useLabelPack } from "../runes/useLabels.svelte";

  let { names, labels, class: className = "", ...rest }: BlessTypingIndicatorProps = $props();

  const pack = useLabelPack("BlessTypingIndicator");
  const text = $derived({
    one: (n: string) => `${n} is typing…`,
    two: (a: string, b: string) => `${a} and ${b} are typing…`,
    many: (n: string, more: number) => `${n} and ${more} others are typing…`,
    ...(pack() as Partial<{
      one: (name: string) => string;
      two: (a: string, b: string) => string;
      many: (name: string, more: number) => string;
    }>),
    ...labels,
  });

  const line = $derived.by(() => {
    const a = names[0];
    const b = names[1];
    if (!a) return "";
    if (!b) return text.one(a);
    return names.length === 2 ? text.two(a, b) : text.many(a, names.length - 1);
  });
</script>

<div class={["bless-typing", className].filter(Boolean).join(" ")} role="status" {...rest}>
  {#if line}
    <span class="bless-typing__dots" aria-hidden="true"><span></span><span></span><span></span></span>
    <span>{line}</span>
  {/if}
</div>