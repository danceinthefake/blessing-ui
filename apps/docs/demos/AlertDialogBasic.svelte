<script lang="ts">
  import { BlessAlertDialog, BlessButton, useToast } from "blessing-ui";
  let open = $state(false);
  let busy = $state(false);
  const toast = useToast();
  async function del() {
    busy = true;
    await new Promise((r) => setTimeout(r, 800));
    busy = false;
    open = false;
    // no Undo: this can't be reversed, which is the only reason to ask first
    toast.success({ title: "Project deleted" });
  }
</script>

<BlessButton
  color="danger"
  onclick={() => {
    open = true;
  }}
>
  Delete project
</BlessButton><BlessAlertDialog
  bind:open
  title="Delete project?"
  description="This permanently removes the project and its 12 files."
  labels={{ confirm: "Delete" }}
  loading={busy}
  onconfirm={del}
/>
