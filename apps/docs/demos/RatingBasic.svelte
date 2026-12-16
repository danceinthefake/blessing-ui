<script lang="ts">
  import { BlessRating } from "blessing-ui";
  let stars = $state(3);
  let love = $state(2);
</script>

<div class="row">
  <BlessRating bind:value={stars} label="Episode rating" />
  <BlessRating value={4} readonly size="sm" />
  <BlessRating bind:value={love} size="lg" icon="♥" max={3} label="Favourite" />
  <BlessRating value={1} disabled />
  <small>{stars} / 5 · click the current star to clear</small>
</div>
