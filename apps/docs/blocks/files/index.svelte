<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick } from "svelte";

  import {
    BlessAlertDialog,
    BlessButton,
    BlessDescriptions,
    BlessField,
    BlessFileBrowser,
    BlessForm,
    BlessInput,
    BlessModal,
    BlessQuotaUsage,
    BlessText,
    BlessUploader,
    useToast,
    type BlessUpload,
  } from "blessing-ui";
  import { mockFilesApi } from "./api";
  import { useFiles } from "./useFiles.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const files = useFiles(mockFilesApi);
  const MB = 1024 * 1024;
  let view = $state<"grid" | "list">("grid");
  const bytes = (n: number) =>
    n >= MB ? `${(n / MB).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`;
  const kind = (name: string) => name.split(".").pop()!.toUpperCase();
  const toastApi = useToast();

  // a picked file shows its details: focus moves there, so a screen reader hears the name
  let details = $state<HTMLElement>();
  let watching = false;
  $effect(() => {
    const n = files.selected;
    if (!watching) return void (watching = true);
    if (n) tick().then(() => details?.focus());
  });

  let uploading = $state(false);
  function onUpload(
    item: BlessUpload,
    progress: (n: number) => void,
    done: () => void,
    fail: (m?: string) => void,
  ) {
    files.upload(item.file, progress).then(done, (e: Error) => fail(e.message));
  }

  let renaming = $state(false);
  let newName = $state("");
  let renameError = $state("");
  function startRename() {
    newName = files.selected!.name;
    renameError = "";
    renaming = true;
  }
  async function onRename() {
    renameError = await files.rename(newName);
    if (!renameError) renaming = false;
  }

  let deleting = $state(false);
  async function onDelete() {
    const name = files.selected!.name;
    await files.remove();
    deleting = false;
    toastApi.toast({ title: `${name} deleted`, color: "success" });
  }
</script>

<div class="files">
  <aside class="files__aside" aria-label="Storage">
    <BlessButton
      block
      onclick={() => {
        uploading = true;
      }}
    >
      Upload
    </BlessButton>
    <BlessQuotaUsage
      quotas={[{ label: "Storage", used: Math.round(files.used / MB), limit: 2048, unit: "MB" }]}
      locale="en-US"
    />
  </aside>
  <div class="files__main">
    <div class="files__bar">
      <BlessText as="h1" size="lg" weight="light">Files</BlessText>
      <BlessInput
        bind:value={files.query}
        type="search"
        aria-label="Search in this folder"
        placeholder="Search in this folder"
        class="files__search"
      />
    </div>
    <BlessFileBrowser
      bind:view
      items={files.items}
      path={files.path}
      locale="en-US"
      onopen={(f) => files.open(f.id)}
      onnavigate={files.open}
    />
  </div>
  {#if files.selected}
    <section bind:this={details} tabindex="-1" class="files__details" aria-labelledby="files-name">
      <BlessText id="files-name" as="h2" weight="bold" class="files__name">
        {files.selected.name}
      </BlessText>
      <BlessDescriptions
        columns={1}
        items={[
          { label: "Type", value: kind(files.selected.name) },
          { label: "Size", value: bytes(files.selected.size ?? 0) },
          { label: "Modified", value: files.selected.modified },
          { label: "Folder", value: files.path.at(-1)!.label },
        ]}
      />
      <div class="files__actions">
        <BlessButton variant="outline" size="sm" onclick={startRename}>Rename</BlessButton>
        <BlessButton
          variant="outline"
          color="danger"
          size="sm"
          onclick={() => {
            deleting = true;
          }}
        >
          Delete
        </BlessButton>
        <BlessButton
          variant="ghost"
          size="sm"
          onclick={() => {
            files.selected = undefined;
          }}
        >
          Close
        </BlessButton>
      </div>
    </section>
  {/if}
  <BlessModal bind:open={uploading} title="Upload to this folder" size="sm">
    <BlessUploader
      multiple
      auto
      maxSize={50 * MB}
      hint="Up to 50 MB per file"
      onupload={onUpload}
    />
  </BlessModal>
  <BlessModal bind:open={renaming} title="Rename" size="sm">
    <BlessForm class="files__form" onsubmit={onRename}>
      <BlessField label="Name" error={renameError}>
        <BlessInput
          bind:value={newName}
          name="name"
          oninput={() => {
            renameError = "";
          }}
        />
      </BlessField>
      <BlessButton type="submit">Save</BlessButton>
    </BlessForm>
  </BlessModal>
  <BlessAlertDialog
    bind:open={deleting}
    title={`Delete ${files.selected?.name}?`}
    description="You cannot undo this."
    color="danger"
    labels={{ confirm: "Delete" }}
    onconfirm={onDelete}
  />
</div>

<style>
  .files {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr) auto;
    gap: var(--bless-space-6);
    align-items: start;
    padding: var(--bless-space-6);
  }
  .files__aside {
    display: grid;
    gap: var(--bless-space-6);
  }
  .files__main {
    display: grid;
    gap: var(--bless-space-4);
  }
  .files__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--bless-space-3);
  }
  .files__details {
    display: grid;
    gap: var(--bless-space-4);
    width: 16rem;
    padding: var(--bless-space-4);
    border-radius: var(--bless-radius);
    background: var(--bless-color-surface);
    box-shadow: var(--bless-shadow-sm);
  }
  .files__details:focus {
    outline: none;
  }
  :global(.files__name) {
    overflow-wrap: anywhere;
  }
  .files__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--bless-space-2);
  }
  :global(.files__form) {
    display: grid;
    gap: var(--bless-space-4);
  }
  @media (max-width: 900px) {
    .files {
      grid-template-columns: minmax(0, 1fr);
      padding-inline: var(--bless-space-4);
    }
    .files__details {
      width: auto;
    }
  }
</style>
