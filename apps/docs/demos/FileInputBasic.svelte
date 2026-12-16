<script lang="ts">
  import { BlessFileInput } from "blessing-ui";
  let files = $state<File[]>([]);
</script>

<div class="col" style="max-width: 480px">
  <BlessFileInput
    bind:value={files}
    multiple
    accept="image/*,.pdf"
    hint="PNG, JPG or PDF · up to 10 MB"
  />
  <BlessFileInput label="Single, invalid" invalid />
  <BlessFileInput label="Disabled" disabled />
</div>
