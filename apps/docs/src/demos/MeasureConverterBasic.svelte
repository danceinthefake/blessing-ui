<script lang="ts">
import { BlessMeasureConverter, type BlessMeasureKind } from "blessing-ui";

let kind = $state<BlessMeasureKind>("length");
let amount = $state(5);
let from = $state("kilometer");
let to = $state("mile");
</script>

<BlessMeasureConverter bind:kind={kind} bind:amount={amount} bind:from={from} bind:to={to} />
