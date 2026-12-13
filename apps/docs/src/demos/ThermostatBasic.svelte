<script lang="ts">
import { BlessThermostat, type BlessThermostatMode } from "blessing-ui";

let target = $state(22.5);
let mode = $state<BlessThermostatMode>("auto");
</script>

<BlessThermostat bind:value={target} bind:mode={mode} current={25.5} />
