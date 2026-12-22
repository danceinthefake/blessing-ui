<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessConfirmPopupLabels {
    confirm: string;
    cancel: string;
  }

  export interface BlessConfirmPopupProps extends BlessExpressionOptions {
    message: string;
    title?: string;
    color?: "accent" | "danger" | "text";
    placement?: Placement;
    open?: boolean;
    labels?: Partial<BlessConfirmPopupLabels>;
    class?: string;
    onconfirm?: () => void;
    oncancel?: () => void;
    trigger?: Snippet<[{ open: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessConfirmPopup.css";

  let {
    expression,
    expressionMotion,
    message,
    title,
    color = "text",
    placement = "bottom",
    open = $bindable(false),
    labels,
    class: className = "bless-confirm",
    onconfirm,
    oncancel,
    trigger,
    ...rest
  }: BlessConfirmPopupProps = $props();

  const pack = useLabelPack("BlessConfirmPopup");
  const text = $derived<BlessConfirmPopupLabels>({
    confirm: "Confirm",
    cancel: "Cancel",
    ...(pack() as Partial<BlessConfirmPopupLabels>),
    ...labels,
  });

  let triggerEl: HTMLElement | null = null;
  let rootEl = $state<HTMLElement | undefined>();

  $effect(() => {
    if (open) {
      triggerEl = document.activeElement as HTMLElement | null;
      tick().then(() =>
        tick().then(() => rootEl?.querySelector<HTMLElement>(".bless-confirm__cancel")?.focus()),
      );
    } else {
      tick().then(() => triggerEl?.focus?.());
    }
  });

  function done(ok: boolean) {
    open = false;
    if (ok) onconfirm?.();
    else oncancel?.();
  }
</script>

<div bind:this={rootEl}>
  <BlessPopover
    {expression}
    {expressionMotion}
    bind:open
    {placement}
    {title}
    class={className}
    {...rest}
  >
    {#snippet anchor({ open: isOpen })}
      {@render trigger?.({ open: isOpen })}
    {/snippet}
    <p class="bless-confirm__msg">{message}</p>
    <div class="bless-confirm__actions">
      <BlessButton
        class="bless-confirm__cancel"
        size="sm"
        variant="outline"
        onclick={() => done(false)}
      >
        {text.cancel}
      </BlessButton>
      <BlessButton size="sm" {color} onclick={() => done(true)}>{text.confirm}</BlessButton>
    </div>
  </BlessPopover>
</div>
