<script lang="ts">
  import { tick } from "svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import BlessAlert from "../../packages/svelte/src/components/BlessAlert.svelte";
  import BlessTabs from "../../packages/svelte/src/components/BlessTabs.svelte";
  import BlessModal from "../../packages/svelte/src/components/BlessModal.svelte";
  import BlessDrawer from "../../packages/svelte/src/components/BlessDrawer.svelte";
  import BlessAlertDialog from "../../packages/svelte/src/components/BlessAlertDialog.svelte";
  import BlessDropdownMenu from "../../packages/svelte/src/components/BlessDropdownMenu.svelte";
  import BlessPopover from "../../packages/svelte/src/components/BlessPopover.svelte";
  import BlessTooltip from "../../packages/svelte/src/components/BlessTooltip.svelte";
  import { provideExpression } from "./context.ts";
  import type { Expression } from "./expression.ts";
  import Skyline from "./Skyline.svelte";

  let {
    section,
    component,
    override,
    indonesian: id,
    art,
  }: {
    section?: Expression;
    component?: Expression;
    override?: boolean;
    indonesian: boolean;
    art: boolean;
  } = $props();
  provideExpression(() => ({ expression: section }));
  let receipt: ReturnType<typeof BlessAlert>;
  let recipient = $state("Maya");
  let sentTo = $state("");
  let preview = $state(false);
  let historyOpen = $state(false);
  let confirm = $state(false);
  let tab = $state("copy");
  const tabs = $derived([
    { value: "copy", label: id ? "Salinan" : "Review copy" },
    { value: "receipt", label: id ? "Tanda terima" : "Receipt" },
  ]);
  const privacy = $derived(
    id ? "Draf 5 dan catatan Anda tetap pribadi." : "Draft 5 and your notes stay private.",
  );
  const close = $derived({ close: id ? "Tutup" : "Close" });
  const message = $derived(
    sentTo
      ? id
        ? `${sentTo} menerima revisi 4. Belum ada persetujuan.`
        : `${sentTo} received revision 4. Approval is still pending.`
      : id
        ? "Belum ada salinan yang dikirim."
        : "No copy sent yet.",
  );
  async function deliver() {
    sentTo = recipient;
    confirm = false;
    await tick();
    receipt.focus();
  }
</script>

<BlessCard as="article" class="handoff" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll={false} />{/if}
      <div>
        <p class="kicker">{id ? "Bab 04 · Simulasi" : "Chapter 04 · Simulation"}</p>
        <h2>{id ? "Salinan untuk editor" : "The editor’s copy"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor">
    <p>
      {id
        ? "Editor Anda perlu membaca revisi 4. Pilih penerima dan periksa salinannya."
        : "Your editor needs revision 4. Choose who gets it and check the copy before you send."}
    </p>
    <BlessTabs {tabs} bind:value={tab} label={id ? "Peninjauan" : "Chapter handoff"}>
      {#snippet children({ tab: page })}
        {#if page.value === "copy"}
          <div class="handoff-copy">
            <p>{id ? "Penerima" : "Recipient"} · <strong>{recipient}</strong></p>
            <div class="actions">
              <BlessDropdownMenu
                items={[{ label: "Maya" }, { label: "Rani" }]}
                onselect={(item) => {
                  if ("label" in item) recipient = item.label;
                }}
              >
                {#snippet trigger()}
                  <BlessButton variant="outline" disabled={!!sentTo}>
                    {id ? "Pilih editor" : "Choose editor"}
                  </BlessButton>
                {/snippet}
              </BlessDropdownMenu>
              <BlessPopover title={id ? "Akses" : "Access"}>
                {#snippet trigger()}
                  <BlessButton variant="ghost">
                    {id ? "Apa yang dibagikan?" : "What gets shared?"}
                  </BlessButton>
                {/snippet}
                <p>{privacy}</p>
              </BlessPopover>
            </div>
            <div class="actions">
              <BlessButton onclick={() => (preview = true)}>
                {id ? "Pratinjau" : "Preview copy"}
              </BlessButton>
              <BlessTooltip
                text={id ? "Bandingkan revisi 4 dan draf 5." : "Compare revision 4 with draft 5."}
              >
                <BlessButton variant="outline" onclick={() => (historyOpen = true)}>
                  {id ? "Riwayat" : "Version history"}
                </BlessButton>
              </BlessTooltip>
            </div>
          </div>
        {:else}
          <p>{message}</p>
          <p>{privacy}</p>
        {/if}
      {/snippet}
    </BlessTabs>
    <BlessAlert bind:this={receipt} tabindex="-1">{message}</BlessAlert>
    <div class="actions">
      <BlessButton color="accent" disabled={!!sentTo} onclick={() => (confirm = true)}>
        {id ? "Kirim revisi 4" : "Send revision 4"}
      </BlessButton>
      <BlessButton
        variant="ghost"
        onclick={() => {
          recipient = "Maya";
          sentTo = "";
          tab = "copy";
        }}
      >
        {id ? "Ulangi" : "Reset simulation"}
      </BlessButton>
    </div>
  </div>
  <BlessModal
    bind:open={preview}
    title={id ? "Revisi 4" : "Revision 4"}
    labels={close}
    expression={component}
    expressionMotion={override}
  >
    <p>{id ? "Kereta berangkat pukul enam." : "The train left at six."}</p>
    <p>{privacy}</p>
    {#snippet footer()}
      <BlessButton onclick={() => (preview = false)}>
        {id ? "Kembali" : "Back to review"}
      </BlessButton>
    {/snippet}
  </BlessModal>
  <BlessDrawer bind:open={historyOpen} title={id ? "Riwayat" : "Version history"} labels={close}>
    <p>{id ? "Revisi 4 · Kereta berangkat pukul enam." : "Revision 4 · The train left at six."}</p>
    <p>
      {id
        ? "Draf 5 · Kereta terakhir berangkat pukul enam."
        : "Draft 5 · The last train left at six."}
    </p>
    <p>{privacy}</p>
  </BlessDrawer>
  <BlessAlertDialog
    bind:open={confirm}
    color="accent"
    title={id ? `Kirim revisi 4 ke ${recipient}?` : `Send revision 4 to ${recipient}?`}
    description={privacy}
    labels={{ cancel: id ? "Batal" : "Cancel", confirm: id ? "Kirim salinan" : "Send copy" }}
    onconfirm={deliver}
  />
</BlessCard>
