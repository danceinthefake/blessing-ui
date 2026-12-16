<script lang="ts">
  import { BlessCommand, useToast } from "blessing-ui";
  import { commands } from "./_commands";
  const toastApi = useToast();
</script>

<div style="max-width: 480px">
  <BlessCommand
    items={commands}
    inline
    placeholder="Filter commands…"
    onselect={(e) => {
      toastApi.toast(e.label);
    }}
  />
</div>
