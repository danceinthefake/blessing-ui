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
  let skip = $state<HTMLButtonElement | undefined>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let before: HTMLElement | null = null;

  export function dismiss() {
    if (!show) return;
    clearTimeout(timer);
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

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "Escape") return;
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
    // a modal dialog takes focus: onto Skip, so Enter or Esc leaves at once
    tick().then(() => skip?.focus());
    if (duration > 0) timer = setTimeout(dismiss, duration);
    return () => clearTimeout(timer);
  });
</script>

{#if show}
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    class={["bless-splash", className].filter(Boolean).join(" ")}
    role="dialog"
    aria-modal="true"
    aria-label={label}
    onkeydown={onKeyDown}
    out:fade={{ duration: reducedMotion() ? 0 : 400 }}
    {...rest}
    {...expressionFrame()}
  >
    <div class="bless-splash__content">{@render children?.({ dismiss })}</div>
    <button bind:this={skip} type="button" class="bless-splash__skip" onclick={dismiss}>
      {text.skip}
    </button>
  </div>
{/if}
