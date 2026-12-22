<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import { mockSettingsApi, type Profile } from "./api";
  import {
    BlessAlertDialog,
    BlessAvatar,
    BlessButton,
    BlessCheckbox,
    BlessField,
    BlessForm,
    BlessGrid,
    BlessInput,
    BlessPanel,
    BlessSelect,
    BlessText,
    BlessTextarea,
    useToast,
  } from "blessing-ui";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  // the last saved profile; the form edits a copy, so Discard can bring it back
  let saved: Profile = {
    name: "",
    email: "",
    bio: "",
    lang: "ja",
    emails: false,
    push: false,
    digest: false,
  };
  let form = $state({ ...saved });
  onMount(async () => {
    saved = await mockSettingsApi.load();
    Object.assign(form, saved);
  });
  let saving = $state(false);
  const langs = [
    { value: "ja", label: "日本語" },
    { value: "en", label: "English" },
  ];
  let confirmDelete = $state(false);
  const toast = useToast();
  async function save() {
    saving = true;
    await mockSettingsApi.save({ ...form });
    saved = { ...form };
    saving = false;
    toast.success("Settings saved");
  }
  function discard() {
    Object.assign(form, saved);
    toast.info("Changes discarded");
  }
</script>

<!-- a form, so Enter in any field saves --><BlessForm class="settings" onsubmit={save}>
  <BlessText as="h1" size="lg" weight="light">Settings</BlessText>
  <BlessPanel title="Profile" level={2}>
    <div class="settings__avatar">
      <BlessAvatar name={form.name} size="lg" />
      <BlessButton size="sm" variant="outline">Change photo</BlessButton>
    </div>
    <BlessGrid min="220px">
      <BlessField label="Name"><BlessInput bind:value={form.name} /></BlessField>
      <BlessField label="Email"><BlessInput bind:value={form.email} type="email" /></BlessField>
    </BlessGrid>
    <BlessField label="Bio" description="Shown on your public profile.">
      <BlessTextarea bind:value={form.bio} rows={2} autogrow />
    </BlessField>
    <BlessField label="Language"><BlessSelect bind:value={form.lang} options={langs} /></BlessField>
  </BlessPanel>
  <BlessPanel title="Notifications" level={2}>
    <div class="settings__checks">
      <!-- checkboxes, not switches: these apply on Save, and a switch promises it's done now -->
      <BlessCheckbox bind:checked={form.emails}>Email me about account activity</BlessCheckbox>
      <BlessCheckbox bind:checked={form.push}>Push notifications</BlessCheckbox>
      <BlessCheckbox bind:checked={form.digest}>Weekly digest</BlessCheckbox>
    </div>
  </BlessPanel>
  <BlessPanel title="Danger zone" level={2} class="settings__danger">
    <BlessText as="p" size="sm" muted>
      Deleting your account removes all your data. This cannot be undone.
    </BlessText>
    <BlessButton
      color="danger"
      variant="outline"
      size="sm"
      onclick={() => {
        confirmDelete = true;
      }}
    >
      Delete account
    </BlessButton>
  </BlessPanel>
  <div class="settings__bar">
    <BlessButton variant="ghost" onclick={discard}>Discard</BlessButton>
    <BlessButton type="submit" loading={saving}>Save changes</BlessButton>
  </div>
  <BlessAlertDialog
    bind:open={confirmDelete}
    title="Delete account?"
    labels={{ confirm: "Delete" }}
    onconfirm={() => {
      confirmDelete = false;
    }}
  >
    Everything goes: profile, history, files. Type your password on the next screen to confirm.
  </BlessAlertDialog>
</BlessForm>

<style>
  :global(.settings) {
    display: grid;
    gap: var(--bless-space-6);
    max-width: 640px;
    margin: 0 auto;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .settings__avatar {
    display: flex;
    align-items: center;
    gap: var(--bless-space-4);
    margin-bottom: var(--bless-space-4);
  }
  :global(.settings) :global(.bless-field) {
    margin-bottom: var(--bless-space-4);
  }
  .settings__checks {
    display: grid;
    gap: var(--bless-space-3);
  }
  :global(.settings__danger) :global(.bless-panel__title) {
    color: var(--bless-color-danger-text);
  }
  :global(.settings__danger) :global(p.bless-text) {
    margin-bottom: var(--bless-space-3);
  }
  .settings__bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--bless-space-2);
    padding-top: var(--bless-space-4);
    border-top: var(--bless-border-width) solid var(--bless-color-border);
  }
</style>
