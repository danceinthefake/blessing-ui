<script lang="ts">
  import { BlessButton, BlessInput, BlessToolbar, BlessSeparator, BlessAvatar } from "blessing-ui";
</script>

<BlessToolbar label="Editor">
  {#snippet start()}
    <BlessButton size="sm">New</BlessButton><BlessButton size="sm" variant="outline">
      Open
    </BlessButton><BlessSeparator orientation="vertical" style="height: 24px" /><BlessButton
      size="sm"
      variant="ghost"
    >
      Share
    </BlessButton>{/snippet}
  {#snippet center()}
    <BlessInput
      size="sm"
      placeholder="search…"
      aria-label="Search"
      style="width: 220px"
    />{/snippet}
  {#snippet end()}
    <BlessAvatar name="Megumi Kato" size="sm" />{/snippet}
</BlessToolbar>
