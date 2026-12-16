<script lang="ts">
  import { BlessButton, BlessInput, BlessInputGroup } from "blessing-ui";
</script>

<div class="col">
  <BlessInputGroup>
    <BlessInput placeholder="saenai.tv" aria-label="Domain" />{#snippet prefix()}
      https://{/snippet}
    {#snippet suffix()}
      .com{/snippet}
  </BlessInputGroup>
  <BlessInputGroup>
    <BlessInput placeholder="search episodes" aria-label="Search episodes" />{#snippet suffix()}
      <BlessButton size="sm">Go</BlessButton>{/snippet}
  </BlessInputGroup>
  <BlessInputGroup size="sm" disabled>
    <BlessInput size="sm" value="1980" aria-label="Price" />{#snippet prefix()}
      ¥{/snippet}
  </BlessInputGroup>
</div>
