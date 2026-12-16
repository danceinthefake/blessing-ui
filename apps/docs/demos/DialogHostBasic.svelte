<script lang="ts">
  import { BlessButton, useDialog } from "blessing-ui";
  import RenameForm from "./parts/DialogRenameForm.svelte";
  // <BlessDialogHost /> is mounted once at the app root (this site does it in the theme layout)
  const dialog = useDialog();
  let result = $state<string | undefined>();

  async function rename() {
    result = await dialog.open<string>({
      title: "Rename episode",
      component: RenameForm,
      props: { current: "第3話" },
      size: "sm",
    });
  }
  async function info() {
    await dialog.open({
      title: "Heads up",
      text: "This modal was opened from code, no template needed.",
    });
  }
</script>

<div class="row">
  <BlessButton onclick={rename}>Rename…</BlessButton>
  <BlessButton variant="outline" onclick={info}>Text only</BlessButton>
  <small>result: {result ?? "—"}</small>
</div>
