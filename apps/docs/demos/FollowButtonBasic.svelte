<script lang="ts">
  import { BlessFollowButton } from "blessing-ui";

  let studio = $state(false);
  let ana = $state(true);
</script>

<div style="display: grid; gap: 12px; justify-items: start">
  <BlessFollowButton bind:value={studio} name="Home Studio" followers={12480} />
  <BlessFollowButton bind:value={ana} name="Ana Putri" followers={831} />
  <BlessFollowButton name="Radio Kita" followers={2310000} locale="id-ID" />
</div>
