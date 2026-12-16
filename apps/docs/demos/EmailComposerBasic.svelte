<script lang="ts">
  import { BlessEmailComposer, type BlessEmailDraft } from "blessing-ui";

  let draft = $state<BlessEmailDraft>({
    to: ["budi@homestudio.example"],
    cc: [],
    subject: "Episode 41: the final edit",
    body: "Hi Budi,\n\nThe edit is ready. Can you listen before Thursday?\n\nAna",
  });
  let status = $state("");
</script>

<BlessEmailComposer
  bind:value={draft}
  style="max-width: 640px"
  onsend={(e) => {
    (() => {
      status = `Sent to ${draft.to.join(", ")}`;
    })();
  }}
  ondiscard={() => {
    status = "Discarded";
  }}
/>{#if status}
  <p style="margin-top: 12px">{status}</p>
{/if}
