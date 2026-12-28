<script lang="ts">
  import { tick } from "svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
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
  let receipt = $state<HTMLDivElement>();
  const receiptId = $props.id();
  let editor: HTMLDivElement;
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
  const sentence = $derived(id ? "Kereta berangkat pukul enam." : "The train left at six.");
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
  async function reviewCopy() {
    tab = "copy";
    await tick();
    editor.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus();
  }

  async function deliver() {
    if (sentTo) return;
    sentTo = recipient;
    confirm = false;
    tab = "receipt";
    await tick();
    receipt?.focus();
  }
</script>

<BlessCard as="article" class="handoff" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll={false} />{/if}
      <div>
        <p class="kicker">{id ? "Simulasi bab 4" : "Chapter 4 simulation"}</p>
        <h2>{id ? "Salinan untuk editor" : "The editor’s copy"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor" bind:this={editor}>
    <BlessTabs
      {tabs}
      bind:value={tab}
      data-local-state
      label={id ? "Peninjauan" : "Chapter handoff"}
    >
      {#snippet children({ tab: page })}
        {#if page.value === "copy"}
          <div class="handoff-copy">
            <div class="actions">
              <h3>{id ? `Revisi 4 untuk ${recipient}` : `Revision 4 for ${recipient}`}</h3>
              {#if !sentTo}
                <BlessDropdownMenu
                  items={[{ label: "Maya" }, { label: "Rani" }]}
                  onselect={(item) => {
                    if ("label" in item) recipient = item.label;
                  }}
                >
                  {#snippet trigger()}
                    <BlessButton variant="outline">
                      {id ? "Pilih editor" : "Choose editor"}
                    </BlessButton>
                  {/snippet}
                </BlessDropdownMenu>
              {/if}
            </div>
            <p>
              {id
                ? "Kata “terakhir” hanya ada di draf 5. Periksa salinan untuk editor."
                : "Only draft 5 calls it the last train. Check the editor’s copy."}
            </p>
            <div class="actions">
              <BlessButton variant="outline" onclick={() => (preview = true)}>
                {id ? "Pratinjau" : "Preview copy"}
              </BlessButton>
              <BlessTooltip
                text={id ? "Bandingkan revisi 4 dan draf 5." : "Compare revision 4 with draft 5."}
              >
                <BlessButton variant="ghost" onclick={() => (historyOpen = true)}>
                  {id ? "Riwayat" : "Version history"}
                </BlessButton>
              </BlessTooltip>
            </div>
            {#if !sentTo}
              <div class="actions handoff-send">
                <BlessButton color="accent" onclick={() => (confirm = true)}>
                  {id ? "Kirim revisi 4" : "Send revision 4"}
                </BlessButton>
                <BlessPopover title={id ? "Akses" : "Access"}>
                  {#snippet trigger()}
                    <BlessButton variant="ghost">
                      {id ? "Apa yang dibagikan?" : "What gets shared?"}
                    </BlessButton>
                  {/snippet}
                  <p>{privacy}</p>
                </BlessPopover>
              </div>
            {:else}
              <p>{privacy}</p>
            {/if}
          </div>
        {:else}
          <div class="handoff-copy">
            <div
              bind:this={receipt}
              role="region"
              aria-label={tabs[1].label}
              aria-describedby={receiptId}
              tabindex="-1"
            >
              <p id={receiptId}>{message}</p>
            </div>
            {#if sentTo}
              <p>“{sentence}”</p>
              <p>{privacy}</p>
            {/if}
            <div class="actions">
              <BlessButton variant="outline" onclick={reviewCopy}>
                {id ? "Lihat salinan" : "Review the copy"}
              </BlessButton>
              {#if sentTo}
                <BlessButton
                  variant="ghost"
                  onclick={() => {
                    recipient = "Maya";
                    sentTo = "";
                    reviewCopy();
                  }}
                >
                  {id ? "Ulangi simulasi" : "Reset simulation"}
                </BlessButton>
              {/if}
            </div>
          </div>
        {/if}
      {/snippet}
    </BlessTabs>
  </div>
  <BlessModal
    bind:open={preview}
    title={id ? `Revisi 4 untuk ${recipient}` : `Revision 4 for ${recipient}`}
    labels={close}
    expression={component}
    expressionMotion={override}
  >
    <p>{sentence}</p>
    <p>{privacy}</p>
    {#snippet footer()}
      <BlessButton onclick={() => (preview = false)}>
        {id ? "Kembali" : "Back to review"}
      </BlessButton>
    {/snippet}
  </BlessModal>
  <BlessDrawer bind:open={historyOpen} title={id ? "Riwayat" : "Version history"} labels={close}>
    <h3>{id ? "Revisi 4" : "Revision 4"}</h3>
    <p>{sentence}</p>
    <h3>{id ? "Draf 5" : "Draft 5"}</h3>
    <p>
      {id ? "Kereta terakhir berangkat pukul enam." : "The last train left at six."}
    </p>
    <p>{privacy}</p>
  </BlessDrawer>
  <BlessAlertDialog
    bind:open={confirm}
    role="dialog"
    color="accent"
    title={id ? `Kirim revisi 4 ke ${recipient}?` : `Send revision 4 to ${recipient}?`}
    description={privacy}
    labels={{ cancel: id ? "Batal" : "Cancel", confirm: id ? "Kirim salinan" : "Send copy" }}
    onconfirm={deliver}
  />
</BlessCard>
