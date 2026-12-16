<script module lang="ts">
  export interface BlessDialogHostProps {
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import type { Component } from "svelte";
  import BlessModal from "./BlessModal.svelte";
  import { dialogState, useDialog } from "../runes/useDialog.svelte";
  import "@blessing-ui/core/styles/components/BlessDialogHost.css";

  const { close } = useDialog();
</script>

{#each dialogState.items as d (d.id)}
  <BlessModal
    open={d.open}
    title={d.title}
    size={d.size ?? "md"}
    dismissible={d.dismissible ?? true}
    onchange={(v: boolean) => !v && close(d.id)}
  >
    {#if d.component}
      {@const Comp = d.component as Component<
        Record<string, unknown> & { close: (result?: unknown) => void }
      >}
      <Comp {...d.props ?? {}} close={(r) => close(d.id, r)} />
    {:else}
      <p class="bless-dialog-host__text">{d.text}</p>
    {/if}
  </BlessModal>
{/each}