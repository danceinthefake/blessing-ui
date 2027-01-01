<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSheetLabels {
    close: string;
  }

  export interface BlessSheetProps extends BlessExpressionOptions {
    side?: "left" | "right" | "top" | "bottom";
    title?: string;
    size?: string;
    dismissible?: boolean;
    /** bottom drawer: show drag handle and allow swipe-down to close */
    handle?: boolean;
    labels?: Partial<BlessSheetLabels>;
    open?: boolean;
    class?: string;
    titleSlot?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    onclose?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/dialog.css";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessSheet.css";

  let {
    expression,
    expressionMotion,
    side = "right",
    title,
    size,
    dismissible = true,
    handle = false,
    labels,
    open = $bindable(false),
    class: className = "",
    titleSlot,
    footer,
    children,
    onclose,
    ...rest
  }: BlessSheetProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessSheet");
  const text = $derived<BlessSheetLabels>({
    close: "Close",
    ...(pack() as Partial<BlessSheetLabels>),
    ...labels,
  });

  const uid = $props.id();
  const titleId = `${uid}-title`;
  let dialogEl = $state<HTMLDialogElement | undefined>();
  let dragY = $state(0);
  let startY = 0;
  let downOnBackdrop = false;

  function sync(isOpen: boolean) {
    const el = dialogEl;
    if (!el) return;
    if (isOpen && !el.open) {
      el.showModal();
      if (!el.contains(document.activeElement))
        el.querySelector<HTMLElement>(".bless-sheet__panel")?.focus();
    } else if (!isOpen && el.open) el.close();
  }

  $effect(() => {
    const o = open;
    void tick().then(() => sync(o));
  });

  function onDialogClose() {
    // A queued close event can arrive after the same sheet has already reopened.
    if (dialogEl?.open) return;
    open = false;
    onclose?.();
  }

  function onBackdropDown(e: PointerEvent) {
    downOnBackdrop = e.target === dialogEl;
  }

  function onBackdrop(e: MouseEvent) {
    if (dismissible && downOnBackdrop && e.target === dialogEl) open = false;
  }

  function onDown(e: PointerEvent) {
    startY = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onMove(e: PointerEvent) {
    if (startY) dragY = Math.max(0, e.clientY - startY);
  }

  function onUp() {
    if (dragY > 80 && dismissible) open = false;
    dragY = 0;
    startY = 0;
  }
</script>

<dialog
  bind:this={dialogEl}
  class={["bless-sheet", `bless-sheet--${side}`, className].filter(Boolean).join(" ")}
  style={size ? `--_size: ${size}` : undefined}
  aria-labelledby={title || titleSlot ? titleId : undefined}
  onclose={onDialogClose}
  oncancel={(e) => dismissible && (e.preventDefault(), (open = false))}
  onpointerdown={onBackdropDown}
  onclick={onBackdrop}
  {...rest}
  {...appearance}
>
  <div
    class="bless-sheet__panel"
    {...appearance}
    tabindex="-1"
    style={dragY ? `transform: translateY(${dragY}px); transition: none` : undefined}
  >
    {#if handle}
      <!-- svelte-ignore a11y_no_static_element_interactions (drag the handle to close; Escape and the close button do the same) -->
      <div
        class="bless-sheet__handle"
        onpointerdown={onDown}
        onpointermove={onMove}
        onpointerup={onUp}
        onpointercancel={onUp}
      >
        <span></span>
      </div>
    {/if}
    <button
      type="button"
      class="bless-sheet__close"
      aria-label={text.close}
      onclick={() => (open = false)}
    >
      <BlessIcon name="close" size="sm" />
    </button>
    {#if title || titleSlot}
      <header class="bless-sheet__header">
        <h2 id={titleId} class="bless-sheet__title">
          {#if titleSlot}
            {@render titleSlot()}
          {:else}
            {title}
          {/if}
        </h2>
      </header>
    {/if}
    <div class="bless-sheet__body">{@render children?.()}</div>
    {#if footer}
      <footer class="bless-sheet__footer">{@render footer()}</footer>
    {/if}
  </div>
</dialog>
