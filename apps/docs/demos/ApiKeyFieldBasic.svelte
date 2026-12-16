<script lang="ts">
  import { BlessApiKeyField } from "blessing-ui";

  // a made-up key; on a real page it comes from your server
  let key = $state("sk_demo_7Hq2LmN4pX9rT6vW1zB3cD5f");
  let made = $state("3 Nov 2026");
  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function regenerate() {
    const bytes = crypto.getRandomValues(new Uint8Array(24));
    key = `sk_demo_${[...bytes].map((b) => letters[b % letters.length]).join("")}`;
    made = "just now";
  }
</script>

<BlessApiKeyField
  value={key}
  name="Upload script"
  created={made}
  lastUsed="2 hours ago"
  style="max-width: 560px"
  onregenerate={regenerate}
/>
