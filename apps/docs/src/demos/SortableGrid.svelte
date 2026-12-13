<script lang="ts">
import { BlessSortable } from "blessing-ui";
let tiles = $state(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
</script>

<div style="max-width: 420px"><BlessSortable bind:value={tiles} columns={3} label="Days" row-key={(t: string) => t} /></div>
