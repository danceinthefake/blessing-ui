<script lang="ts">
  import { BlessReviewSummary, BlessText } from "blessing-ui";

  let filter = $state<number>();
</script>

<div style="max-width: 560px">
  <BlessReviewSummary bind:filter counts={[812, 236, 74, 21, 39]} />
  <BlessText as="p" size="sm" style="margin-top: 12px">
    {filter ? `Showing the ${filter}-star reviews` : "Showing all reviews"}
  </BlessText>
</div>
