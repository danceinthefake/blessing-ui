<script lang="ts">
  import { BlessButton, BlessReportDialog } from "blessing-ui";

  let open = $state(false);
  let sent = $state("");
</script>

<BlessButton
  variant="outline"
  onclick={() => {
    open = true;
  }}
>
  Report this comment
</BlessButton><BlessReportDialog
  bind:open
  subject="this comment"
  onreport={(reason, note) => (sent = note ? `${reason}: ${note}` : reason)}
/>{#if sent}
  <p style="margin-top: 12px">Report sent: {sent}</p>
{/if}
