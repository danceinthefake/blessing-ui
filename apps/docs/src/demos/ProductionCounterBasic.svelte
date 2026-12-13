<script lang="ts">
import { BlessProductionCounter } from "blessing-ui";

let good = $state(142);
let scrap = $state(3);
</script>

<BlessProductionCounter bind:good={good} bind:scrap={scrap} target={200} />
