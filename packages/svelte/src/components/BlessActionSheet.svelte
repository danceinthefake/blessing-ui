<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAction {
    label: string;
    value: string;
    icon?: string;
    description?: string;
    danger?: boolean;
    disabled?: boolean;
  }

  export interface BlessActionSheetLabels {
    cancel: string;
  }

  export interface BlessActionSheetProps extends BlessExpressionOptions {
    actions: BlessAction[];
    title?: string;
    /** icon grid instead of a list */
    grid?: boolean;
    /** show a cancel row at the bottom */
    cancel?: boolean;
    open?: boolean;
    labels?: Partial<BlessActionSheetLabels>;
    class?: string;
    onselect?: (action: BlessAction) => void;
    oncancel?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessDrawer from "./BlessDrawer.svelte";
  import "@blessing-ui/core/styles/components/BlessActionSheet.css";

  let {
    expression,
    expressionMotion,
    actions,
    title,
    grid = false,
    cancel = true,
    open = $bindable(false),
    labels,
    class: className = "bless-actionsheet",
    onselect,
    oncancel,
    ...rest
  }: BlessActionSheetProps = $props();

  const pack = useLabelPack("BlessActionSheet");
  const text = $derived<BlessActionSheetLabels>({
    cancel: "Cancel",
    ...(pack() as Partial<BlessActionSheetLabels>),
    ...labels,
  });

  let picked = false;

  function pick(a: BlessAction) {
    if (a.disabled) return;
    picked = true;
    onselect?.(a);
    open = false;
  }

  $effect(() => {
    if (open) picked = false;
  });

  function dismiss() {
    picked = false;
    open = false;
  }

  function onClose() {
    if (!picked) oncancel?.();
    picked = false;
  }
</script>

{#snippet cancelButton()}
  <button type="button" class="bless-actionsheet__cancel" onclick={dismiss}>
    {text.cancel}
  </button>
{/snippet}

<BlessDrawer
  {expression}
  {expressionMotion}
  bind:open
  {title}
  footer={cancel ? cancelButton : undefined}
  class={className}
  onclose={onClose}
  {...rest}
>
  <div
    class={["bless-actionsheet__list", grid ? "bless-actionsheet__list--grid" : ""]
      .filter(Boolean)
      .join(" ")}
    role="group"
    aria-label={title ?? "Actions"}
  >
    {#each actions as a (a.value)}
      <button
        type="button"
        class={["bless-actionsheet__item", a.danger ? "bless-actionsheet__item--danger" : ""]
          .filter(Boolean)
          .join(" ")}
        disabled={a.disabled}
        onclick={() => pick(a)}
      >
        {#if a.icon}
          <span class="bless-actionsheet__icon" aria-hidden="true">{a.icon}</span>
        {/if}
        <span class="bless-actionsheet__text">
          <span class="bless-actionsheet__label">{a.label}</span>
          {#if a.description && !grid}
            <span class="bless-actionsheet__desc">{a.description}</span>
          {/if}
        </span>
      </button>
    {/each}
  </div>
</BlessDrawer>
