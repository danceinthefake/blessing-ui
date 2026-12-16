<script lang="ts">
  import { BlessField, BlessInput, BlessSavedForm, BlessTextarea } from "blessing-ui";

  // type, wait a moment, then reload the page: the form offers your draft
  let values = $state<Record<string, unknown>>({ business: "", city: "", activity: "" });
  let sent = $state(false);
</script>

<BlessSavedForm
  bind:values
  storageKey="demo-business-permit"
  onsubmit={() => {
    sent = true;
  }}
  onlater={() => {
    sent = false;
  }}
>
  <BlessField label="Name of the business">
    <BlessInput bind:value={values.business as string} />
  </BlessField><BlessField label="City">
    <BlessInput bind:value={values.city as string} />
  </BlessField><BlessField label="What does the business do?" description="Two or three sentences.">
    <BlessTextarea bind:value={values.activity as string} />
  </BlessField>
</BlessSavedForm>{#if sent}
  <div style="margin-top: 12px">Sent. The draft is gone.</div>
{/if}
