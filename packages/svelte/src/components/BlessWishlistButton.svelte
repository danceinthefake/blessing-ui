<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWishlistButtonLabels {
    save: (name: string) => string;
    added: (name: string) => string;
    removed: (name: string) => string;
  }

  export interface BlessWishlistButtonProps extends BlessExpressionOptions {
    /** the name of the product, for the name of the button */
    name: string;
    /** how many people saved it */
    count?: number;
    value?: boolean;
    labels?: Partial<BlessWishlistButtonLabels>;
    class?: string;
    onchange?: (saved: boolean) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessWishlistButton.css";

  let {
    expression,
    expressionMotion,
    name,
    count,
    value = $bindable(false),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessWishlistButtonProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWishlistButton");
  const text = $derived<BlessWishlistButtonLabels>({
    save: (n: string) => `Save ${n} to the wishlist`,
    added: (n: string) => `${n} is in your wishlist.`,
    removed: (n: string) => `${n} is out of your wishlist.`,
    ...(pack() as Partial<BlessWishlistButtonLabels>),
    ...labels,
  });

  // the message is set only by a click, so a page load says nothing
  let said = $state("");

  function toggle() {
    const next = !value;
    value = next;
    said = next ? text.added(name) : text.removed(name);
    onchange?.(next);
  }
</script>

<span class={["bless-wish", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <button
    type="button"
    class={["bless-wish__button", value ? "is-saved" : ""].filter(Boolean).join(" ")}
    aria-pressed={value}
    title={text.save(name)}
    onclick={toggle}
  >
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 8 3.3 4.5 6.8 4.5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3 3.5 0 5.5 3.5 4.2 6.7-1.9 4.7-9.4 9.3-9.4 9.3Z"
      />
    </svg>
    <span class="bless-sr">{text.save(name)}</span>{#if count !== undefined}{" "}<span
        class="bless-wish__count"
      >
        {count}
      </span>{/if}
  </button>
  <span class="bless-sr" role="status">{said}</span>
</span>
