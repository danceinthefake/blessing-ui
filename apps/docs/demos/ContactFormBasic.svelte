<script lang="ts">
  import { BlessContactForm, type BlessContactMessage } from "blessing-ui";

  let state = $state<"idle" | "sending" | "sent" | "error">("idle");
  // a pretend send; post the message to your server here
  function send(m: BlessContactMessage) {
    state = "sending";
    setTimeout(() => (state = m.message.includes("fail") ? "error" : "sent"), 800);
  }
</script>

<BlessContactForm
  topics={["A question about a product", "Studio booking", "Press", "Something else"]}
  {state}
  onsubmit={send}
/>
