<script lang="ts">
  import { BlessInputTags, BlessLabel } from "blessing-ui";
  let tags = $state(["anime", "2015"]);
</script>

<div class="col">
  <BlessLabel for="d-tags">Tags</BlessLabel>
  <BlessInputTags id="d-tags" bind:value={tags} placeholder="type, Enter or comma" max={6} />
  <small>{JSON.stringify(tags, null, 2)}</small>
</div>
