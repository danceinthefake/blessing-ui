<script lang="ts">
import { BlessButton, BlessCircularProgress } from "blessing-ui";
let v = $state(35);
</script>

<div class="row" style="gap: 24px"><BlessCircularProgress value={v} show-value label="Upload" /><BlessCircularProgress value={80} color="success" size={64} thickness={6} show-value label="Storage" /><BlessCircularProgress value={20} color="danger" size={32} thickness={3} label="Battery" /><BlessCircularProgress label="Loading" /><BlessButton size="sm" onclick={(e) => { (() => { v = (v + 15) % 101 })() }}>+15</BlessButton></div>
