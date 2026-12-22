<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessInplaceLabels {
    close: string;
  }

  export interface BlessInplaceProps extends BlessExpressionOptions {
    dismissible?: boolean;
    disabled?: boolean;
    active?: boolean;
    labels?: Partial<BlessInplaceLabels>;
    onopen?: () => void;
    onclose?: () => void;
    class?: string;
    display?: Snippet;
    content?: Snippet<[{ close: () => void }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessInplace.css";

  let {
    expression,
    expressionMotion,
    dismissible = false,
    disabled = false,
    active = $bindable(false),
    labels,
    onopen,
    onclose,
    class: className = "",
    display,
    content,
    ...rest
  }: BlessInplaceProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInplace");
  const text = $derived<BlessInplaceLabels>({
    close: "Close",
    ...(pack() as Partial<BlessInplaceLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();

  const focusIn = (sel: string) =>
    tick().then(() => root?.querySelector<HTMLElement>(sel)?.focus());

  function open() {
    active = true;
    onopen?.();
    focusIn(
      "input, textarea, select, [contenteditable], button, [href], [tabindex]:not([tabindex='-1'])",
    );
  }

  function close() {
    if (!active) return;
    active = false;
    onclose?.();
    focusIn(".bless-inplace__display");
  }
</script>

<div
  bind:this={root}
  class={[
    "bless-inplace",
    active ? "bless-inplace--active" : "",
    disabled ? "bless-inplace--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if !active}
    <button type="button" class="bless-inplace__display" {disabled} onclick={open}>
      {@render display?.()}
    </button>
  {:else}
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <!-- svelte-ignore a11y_no_static_element_interactions (Escape from the focused field inside it closes the editor) -->
    <div
      class="bless-inplace__content"
      onkeydown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          close();
        }
      }}
    >
      {@render content?.({ close })}
      {#if dismissible}
        <button type="button" class="bless-inplace__close" aria-label={text.close} onclick={close}>
          <BlessIcon name="close" size="xs" />
        </button>
      {/if}
    </div>
  {/if}
</div>
