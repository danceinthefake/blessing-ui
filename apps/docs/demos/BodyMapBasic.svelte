<script lang="ts">
  import { BlessBodyMap, type BlessBodyPart } from "blessing-ui";

  let pain = $state<BlessBodyPart[]>(["neck", "rightArm"]);
</script>

<BlessBodyMap bind:value={pain} />
