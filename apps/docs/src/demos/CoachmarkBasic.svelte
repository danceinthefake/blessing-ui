<script lang="ts">
import { BlessButton, BlessCoachmark } from "blessing-ui";

let seen = $state(false);
let log = $state("");
</script>

<div class="row" style="padding: 16px 16px 7rem 7rem"><BlessCoachmark bind:dismissed={seen} text="Export to PDF is here now." ondismiss={(e) => { (() => { log = 'Marked as seen.' })() }}><BlessButton variant="outline">Export</BlessButton></BlessCoachmark><BlessButton size="sm" variant="ghost" onclick={(e) => { (() => { ((seen = false), (log = '')) })() }}>Show again</BlessButton><span aria-live="polite">{log}</span></div>
