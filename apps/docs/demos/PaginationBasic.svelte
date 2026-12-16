<script lang="ts">
  import { BlessPagination } from "blessing-ui";
  let page = $state(7);
  let short = $state(1);
  let linked = $state(3);
</script>

<div class="col" style="max-width: none">
  <BlessPagination bind:value={page} total={20} />
  <BlessPagination bind:value={short} total={5} />
  <BlessPagination bind:value={linked} total={12} siblings={2} href={(p: number) => `#page-${p}`} />
  <small>page: {page}</small>
</div>
