<script lang="ts">
  import type { Snippet } from "svelte";
  import BlessModal from "../../packages/svelte/src/components/BlessModal.svelte";
  let {
    open = $bindable(),
    title,
    returnLabel,
    resume,
    children,
  }: {
    open: boolean;
    title: string;
    returnLabel: string;
    resume: () => void;
    children: Snippet;
  } = $props();
  let returning = false;
  function focusClose(event: Event) {
    const dialog = event.currentTarget as HTMLDialogElement;
    if (dialog.open && document.activeElement === dialog.querySelector(".bless-modal__panel"))
      dialog.querySelector<HTMLButtonElement>(".bless-modal__close")?.focus();
  }
  function cycleReference(event: KeyboardEvent) {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
    const dialog = event.currentTarget as HTMLDialogElement;
    const close = dialog.querySelector<HTMLButtonElement>(".bless-modal__close");
    const back = dialog.querySelector<HTMLButtonElement>("footer button");
    if (!close || !back || event.target !== (event.shiftKey ? close : back)) return;
    event.preventDefault();
    (event.shiftKey ? back : close).focus();
  }
  function closeReference() {
    if (!returning) return;
    returning = false;
    resume();
  }
</script>

<BlessModal
  bind:open
  {title}
  class="api-reference"
  ontoggle={focusClose}
  onkeydown={cycleReference}
  onclose={closeReference}
>
  {#if open}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard readers need to scroll the API independently of the fixed footer.) -->
    <section aria-label="Example and props" tabindex="0" class="api-note">
      {@render children()}
    </section>
  {/if}
  {#snippet footer()}
    <button
      class="primary"
      onclick={() => {
        returning = true;
        open = false;
      }}
    >
      {returnLabel}
    </button>
  {/snippet}
</BlessModal>

<style>
  .api-note:focus-visible {
    outline-offset: -4px;
  }
  .api-note {
    width: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--bless-space-6);
    font:
      1rem/1.55 Inter,
      sans-serif;
    overflow-wrap: anywhere;
  }
  button {
    min-height: 44px;
    line-height: 1.4;
  }
  :global(.api-reference .bless-modal__close) {
    height: 44px;
    width: 44px;
  }
  :global(.api-reference .bless-modal__body) {
    display: flex;
    padding: 0;
    overflow: hidden;
  }
  :global(body:has(.api-reference[open])) {
    overflow: hidden;
  }
</style>
