<script lang="ts">
  import { BlessButton, useToast } from "blessing-ui";
  // <BlessToaster /> is mounted once at the app root (this site does it in the theme layout)
  const toastApi = useToast();
  const reload = () => location.reload();
</script>

<div class="row">
  <BlessButton
    size="sm"
    onclick={() => {
      toastApi.toast("Link copied");
    }}
  >
    Copy link
  </BlessButton>
  <BlessButton
    size="sm"
    onclick={(e) => {
      (() => {
        toastApi.success({ title: "Saved", description: "2 fields updated" });
      })();
    }}
  >
    Save
  </BlessButton>
  <BlessButton
    size="sm"
    onclick={(e) => {
      (() => {
        toastApi.error({ title: "Failed", description: "Network error", duration: 0 });
      })();
    }}
  >
    Sync (fails, stays)
  </BlessButton>
  <BlessButton
    size="sm"
    onclick={() => {
      toastApi.warning("Low disk space");
    }}
  >
    Check storage
  </BlessButton>
  <BlessButton
    size="sm"
    onclick={(e) => {
      (() => {
        toastApi.info({ title: "Update", action: { label: "Reload", onClick: reload } });
      })();
    }}
  >
    New version
  </BlessButton>
</div>
