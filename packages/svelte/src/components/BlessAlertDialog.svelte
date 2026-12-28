<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAlertDialogLabels {
    confirm: string;
    cancel: string;
  }

  export interface BlessAlertDialogProps extends BlessExpressionOptions {
    title: string;
    description?: string;
    /** confirm button color */
    color?: "text" | "accent" | "danger";
    loading?: boolean;
    open?: boolean;
    labels?: Partial<BlessAlertDialogLabels>;
    class?: string;
    onconfirm?: () => void;
    oncancel?: () => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/components/BlessAlertDialog.css";

  let {
    expression,
    expressionMotion,
    title,
    description,
    color = "danger",
    loading = false,
    open = $bindable(false),
    labels,
    class: className = "bless-alert-dialog",
    onconfirm,
    oncancel,
    children,
    ...rest
  }: BlessAlertDialogProps = $props();

  const pack = useLabelPack("BlessAlertDialog");
  const text = $derived<BlessAlertDialogLabels>({
    confirm: "Confirm",
    cancel: "Cancel",
    ...(pack() as Partial<BlessAlertDialogLabels>),
    ...labels,
  });

  const uid = $props.id();
  const descId = `${uid}-desc`;

  let confirmed = false;
  let rootEl = $state<HTMLElement | undefined>();

  $effect(() => {
    if (!open) return;
    confirmed = false;
    tick().then(() =>
      tick().then(() => rootEl?.querySelector<HTMLElement>(".bless-alert-dialog__cancel")?.focus()),
    );
  });

  function onConfirm() {
    confirmed = true;
    onconfirm?.();
  }

  function onClose() {
    if (!confirmed) oncancel?.();
    confirmed = false;
  }
</script>

<div bind:this={rootEl} style="display: contents">
  <BlessModal
    {expression}
    {expressionMotion}
    bind:open
    {title}
    dismissible={false}
    size="sm"
    class={className}
    role="alertdialog"
    aria-describedby={description ? descId : undefined}
    onclose={onClose}
    {...rest}
  >
    {#if description}
      <p id={descId} class="bless-alert-dialog__desc">{description}</p>
    {/if}
    {@render children?.()}
    {#snippet footer()}
      <BlessButton
        class="bless-alert-dialog__cancel"
        variant="outline"
        onclick={() => (open = false)}
      >
        {text.cancel}
      </BlessButton>
      <BlessButton {color} {loading} onclick={onConfirm}>{text.confirm}</BlessButton>
    {/snippet}
  </BlessModal>
</div>
