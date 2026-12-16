<script lang="ts">
  import { BlessButton, BlessConfirmPopup, useToast } from "blessing-ui";
  const toast = useToast();
</script>

<div class="row">
  <BlessConfirmPopup
    message="Delete this episode? This cannot be undone."
    labels={{ confirm: "Delete" }}
    color="danger"
    onconfirm={() => {
      toast.success("Deleted");
    }}
    oncancel={() => {
      toast.info("Kept");
    }}
  >
    {#snippet trigger()}
      <BlessButton color="danger" variant="outline">Delete</BlessButton>{/snippet}
  </BlessConfirmPopup>
  <BlessConfirmPopup
    title="Publish"
    message="Make it visible to everyone?"
    placement="right"
    onconfirm={() => {
      toast.success("Published");
    }}
  >
    {#snippet trigger()}
      <BlessButton>Publish</BlessButton>{/snippet}
  </BlessConfirmPopup>
</div>
