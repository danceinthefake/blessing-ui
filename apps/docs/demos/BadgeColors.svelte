<script lang="ts">
  import { BlessBadge } from "blessing-ui";
  const colors = ["badge", "accent", "danger", "warning", "success", "info", "text"] as const;
</script>

<div class="row">
  {#each colors as c (c)}
    <BlessBadge color={c}>{c}</BlessBadge>
  {/each}
</div>
