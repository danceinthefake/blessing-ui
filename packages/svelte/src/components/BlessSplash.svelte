<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSplashLabels {
    skip: string;
  }

  export interface BlessSplashProps extends BlessExpressionOptions {
    /** localStorage key; splash shows once per key. Omit to show every load */
    once?: string;
    /** auto-dismiss after ms; 0 = manual only */
    duration?: number;
    /** the dialog's accessible name */
    label?: string;
    labels?: Partial<BlessSplashLabels>;
    onfinish?: () => void;
    children?: Snippet<[{ dismiss: () => void }]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount, tick } from "svelte";
  import { fade } from "svelte/transition";
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessSplash.css";

  let {
    expression,
    expressionMotion,
    once,
    duration = 2500,
    label = "Welcome",
    labels,
    onfinish,
    children,
    class: className = "",
    ...rest
  }: BlessSplashProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSplash");
  const text = $derived<BlessSplashLabels>({
    skip: "Skip",
    ...(pack() as Partial<BlessSplashLabels>),
    ...labels,
  });

  let show = $state(false);
  let dialog = $state<HTMLDialogElement>();
  let skip = $state<HTMLButtonElement | undefined>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let before: HTMLElement | null = null;

  export function dismiss() {
    if (!show) return;
    clearTimeout(timer);
    // close first: the page is inert while the modal dialog is open
    dialog?.close?.();
    show = false;
    // Skip goes with the splash: hand focus back to where it was, if anywhere
    if (
      typeof document !== "undefined" &&
      before &&
      before !== document.body &&
      before.isConnected
    ) {
      before.focus();
    }
    if (once) {
      writeStore(once, "1");
    }
    onfinish?.();
  }

  // Escape: fade out through dismiss, not the instant native close
  function cancel(e: Event) {
    e.preventDefault();
    dismiss();
  }

  onMount(() => {
    let seen = false;
    if (once) {
      seen = readStore(once) === "1";
    }
    if (seen) return;
    if (reducedMotion()) {
      onfinish?.();
      return;
    }
    show = true;
    before = document.activeElement as HTMLElement | null;
    // The modal dialog keeps focus off the covered page.
    // Skip gets focus. Enter closes the dialog.
    tick().then(() => {
      if (!dialog?.open) dialog?.showModal?.();
      skip?.focus();
    });
    if (duration > 0) timer = setTimeout(dismiss, duration);
    return () => clearTimeout(timer);
  });
</script>

{#if show}
  <dialog
    bind:this={dialog}
    class={["bless-splash", className].filter(Boolean).join(" ")}
    aria-label={label}
    oncancel={cancel}
    onclose={() => show && dismiss()}
    out:fade={{ duration: reducedMotion() ? 0 : 400 }}
    {...rest}
    {...expressionFrame()}
  >
    <div class="bless-splash__content">{@render children?.({ dismiss })}</div>
    <button bind:this={skip} type="button" class="bless-hit bless-splash__skip" onclick={dismiss}>
      {text.skip}
    </button>
  </dialog>
{/if}
