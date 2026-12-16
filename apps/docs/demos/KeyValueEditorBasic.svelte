<script lang="ts">
  import { BlessField, BlessKeyValueEditor, type BlessKeyValue } from "blessing-ui";

  let headers = $state<BlessKeyValue[]>([
    { key: "Accept", value: "application/json", enabled: true },
    { key: "X-Season", value: "2", enabled: false },
  ]);
  let env = $state<BlessKeyValue[]>([{ key: "DATABASE_URL", value: "ecto://saekano@db/prod" }]);
</script>

<div class="col" style="max-width: 36rem">
  <BlessField label="Request headers">
    <BlessKeyValueEditor bind:rows={headers} toggle />
  </BlessField>
  <BlessField label="Environment variables">
    <BlessKeyValueEditor bind:rows={env} secret />
  </BlessField>
  <code>
    {JSON.stringify(
      headers.filter((h) => h.enabled !== false && h.key).map((h) => h.key),
      null,
      2,
    )}
  </code>
</div>
