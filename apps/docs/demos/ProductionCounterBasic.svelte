<script lang="ts">
  import { BlessProductionCounter } from "blessing-ui";

  let good = $state(142);
  let scrap = $state(3);
</script>

<BlessProductionCounter bind:good bind:scrap target={200} />
