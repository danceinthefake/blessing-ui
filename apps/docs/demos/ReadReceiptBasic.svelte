<script lang="ts">
  import { BlessReadReceipt, type BlessReceiptStatus } from "blessing-ui";

  let retried = $state<BlessReceiptStatus>("failed");
</script>

<div style="display: grid; gap: 10px; justify-items: start">
  <BlessReadReceipt status="sending" time="09:14" />
  <BlessReadReceipt status="sent" time="09:12" />
  <BlessReadReceipt status="delivered" time="09:10" />
  <BlessReadReceipt status="read" time="09:02" />
  <BlessReadReceipt status="read" time="08:55" readBy={["Ana", "Budi", "Citra"]} />
  <BlessReadReceipt
    status={retried}
    time="08:50"
    onretry={() => {
      retried = "sending";
    }}
  />
</div>
