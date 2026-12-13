<script lang="ts">
import { BlessUnitConverter, type BlessUnit } from "blessing-ui";

// the packs of one product: XLR cables come 10 to a box and 12 boxes to a carton
const units: BlessUnit[] = [
  { id: "pcs", name: "pcs", perBase: 1 },
  { id: "box", name: "boxes", perBase: 10 },
  { id: "carton", name: "cartons", perBase: 120 },
];
let amount = $state(275);
let from = $state("pcs");
let to = $state("box");
</script>

<BlessUnitConverter bind:amount={amount} bind:from={from} bind:to={to} units={units} />
