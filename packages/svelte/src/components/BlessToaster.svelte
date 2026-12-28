<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessToasterProps extends BlessExpressionOptions {
    position?:
      "top-end" | "top-start" | "bottom-end" | "bottom-start" | "top-center" | "bottom-center";
    label?: string;
    labels?: Partial<{ close: string }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fly } from "svelte/transition";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { pauseToasts, resumeToasts, toastState, useToast } from "../runes/useToast.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessToaster.css";

  let {
    expression,
    expressionMotion,
    position = "bottom-end",
    label = "Notifications",
    labels,
    class: className = "",
    ...rest
  }: BlessToasterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessToaster");
  const text = $derived({
    close: "Dismiss",
    ...(pack() as Partial<{ close: string }>),
    ...labels,
  });

  const { dismiss } = useToast();
  const flyDur = $derived(reducedMotion() ? 0 : undefined);
</script>

<div
  class={["bless-toaster", `bless-toaster--${position}`, className].filter(Boolean).join(" ")}
  role="region"
  aria-label={label}
  onpointerenter={pauseToasts}
  onpointerleave={resumeToasts}
  onfocusin={pauseToasts}
  onfocusout={resumeToasts}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-toaster__list" role="list" aria-live="polite" aria-relevant="additions">
    {#each toastState.items as t (t.id)}
      <li
        class={["bless-toast", `bless-toast--${t.color}`].join(" ")}
        in:fly={{ x: 24, duration: flyDur ?? 300 }}
        out:fly={{ x: 24, duration: flyDur ?? 350, opacity: 0 }}
      >
        <div class="bless-toast__body" role={t.color === "danger" ? "alert" : undefined}>
          {#if t.title}
            <strong class="bless-toast__title">{t.title}</strong>
          {/if}
          {#if t.description}
            <span class="bless-toast__desc">{t.description}</span>
          {/if}
        </div>
        {#if t.action}
          <button
            type="button"
            class="bless-toast__action"
            onclick={() => {
              t.action!.onClick();
              dismiss(t.id);
            }}
          >
            {t.action.label}
          </button>
        {/if}
        <button
          type="button"
          class="bless-toast__close"
          aria-label={text.close}
          onclick={() => dismiss(t.id)}
        >
          <BlessIcon name="close" size="sm" />
        </button>
      </li>
    {/each}
  </ol>
</div>
