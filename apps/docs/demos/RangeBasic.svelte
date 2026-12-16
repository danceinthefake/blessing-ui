<script lang="ts">
  import { BlessRange } from "blessing-ui";
  let price = $state<[number, number]>([1980, 6800]);
  let hours = $state<[number, number]>([9, 17]);
</script>

<div class="col" style="max-width: 420px">
  <BlessRange
    bind:value={price}
    min={0}
    max={10000}
    step={100}
    gap={500}
    label="Price"
    showValue
    format={(v) => `¥${v.toLocaleString("ja-JP")}`}
  />
  <BlessRange
    bind:value={hours}
    min={0}
    max={24}
    label="Hours"
    showValue
    format={(v) => `${v}:00`}
  />
  <BlessRange value={[30, 70]} disabled />
</div>
