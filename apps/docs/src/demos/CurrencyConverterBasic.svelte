<script lang="ts">
import { BlessCurrencyConverter } from "blessing-ui";

// sample rates for one US dollar; a real page loads them from a rates service
const rates = { USD: 1, EUR: 0.93, IDR: 16250, JPY: 154.2, SGD: 1.34, GBP: 0.79 };
let amount = $state(250);
let from = $state("USD");
let to = $state("IDR");
</script>

<BlessCurrencyConverter bind:amount={amount} bind:from={from} bind:to={to} rates={rates} updated="16 Nov 2026, 09:00" />
