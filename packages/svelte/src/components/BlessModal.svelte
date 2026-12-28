<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessModalLabels {
    close: string;
  }

  export interface BlessModalProps extends BlessExpressionOptions {
    title?: string;
    /** open when location.hash matches; open/close updates the hash */
    hash?: string;
    size?: "sm" | "md" | "lg" | "full";
    /** click on backdrop closes */
    dismissible?: boolean;
    open?: boolean;
    labels?: Partial<BlessModalLabels>;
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
  import { useHash } from "../runes/useHash.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessModal.css";

  let {
    expression,
    expressionMotion,
    title,
    hash: hashKey,
    size = "md",
    dismissible = true,
    open = $bindable(false),
    labels,
    class: className = "",
    titleSlot,
    footer,
    children,
    onclose,
    ...rest
  }: BlessModalProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessModal");
  const text = $derived<BlessModalLabels>({
    close: "Close",
    ...(pack() as Partial<BlessModalLabels>),
    ...labels,
  });

  const uid = $props.id();
  const titleId = `${uid}-title`;
  const hash = useHash();
  let dialogEl = $state<HTMLDialogElement | undefined>();
  let pushed = false;
  let downOnBackdrop = false;

  function sync(isOpen: boolean) {
    const el = dialogEl;
    if (!el) return;
    if (isOpen && !el.open) {
      el.showModal();
      if (!el.contains(document.activeElement))
        el.querySelector<HTMLElement>(".bless-modal__panel")?.focus();
    } else if (!isOpen && el.open) el.close();
  }

  function onCloseEvent() {
    // A queued close event can arrive after the same dialog has already reopened.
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

  $effect(() => {
    const v = open;
    tick().then(() => sync(v));
    if (!hashKey) return;
    if (v && hash.value !== hashKey) {
      history.pushState(null, "", `#${hashKey}`);
      pushed = true;
    } else if (!v && hash.value === hashKey) {
      if (pushed) history.back();
      else history.replaceState(null, "", location.pathname + location.search);
    }
    if (!v) pushed = false;
    hash.value = v ? hashKey : "";
  });

  $effect(() => {
    if (!hashKey) return;
    const h = hash.value;
    if (h === hashKey && !open) pushed = true;
    if ((h === hashKey) !== open) open = h === hashKey;
  });

  $effect(() => {
    if (hashKey && hash.value === hashKey && !open) open = true;
    sync(open);
  });
</script>

<dialog
  bind:this={dialogEl}
  class={["bless-modal", `bless-modal--${size}`, className].filter(Boolean).join(" ")}
  aria-labelledby={title || titleSlot ? titleId : undefined}
  onclose={onCloseEvent}
  oncancel={(e) => {
    e.preventDefault();
    open = false;
  }}
  onpointerdown={onBackdropDown}
  onclick={onBackdrop}
  {...rest}
  {...appearance}
>
  <div class="bless-modal__panel" {...appearance} tabindex="-1">
    <button
      type="button"
      class="bless-modal__close"
      aria-label={text.close}
      onclick={() => (open = false)}
    >
      <BlessIcon name="close" size="sm" />
    </button>
    {#if title || titleSlot}
      <header class="bless-modal__header">
        <h2 id={titleId} class="bless-modal__title">
          {#if titleSlot}
            {@render titleSlot()}
          {:else}
            {title}
          {/if}
        </h2>
      </header>
    {/if}
    <div class="bless-modal__body">{@render children?.()}</div>
    {#if footer}
      <footer class="bless-modal__footer">{@render footer()}</footer>
    {/if}
  </div>
</dialog>
