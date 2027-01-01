<script lang="ts">
  import { BlessReturnRequest, type BlessReturnPayload } from "blessing-ui";
  import { art } from "./_data";

  // the items of order #10204
  const items = [
    { id: "mic", name: "USB microphone", quantity: 1, price: 899000, image: art("🎙️", "f3e1e7") },
    { id: "cable", name: "XLR cable, 3 m", quantity: 3, price: 85000, image: art("🔌", "e8f3df") },
    {
      id: "foam",
      name: "Foam panels, pack of 12",
      quantity: 2,
      price: 240000,
      image: art("🧱", "e6e6e6"),
    },
  ];
  let sent = $state<BlessReturnPayload>();
</script>

<BlessReturnRequest {items} currency="IDR" locale="id-ID" onsubmit={(p) => (sent = p)} />{#if sent}
  <pre style="white-space: pre-wrap; overflow-wrap: anywhere">{JSON.stringify(sent, null, 2)}</pre>
{/if}
