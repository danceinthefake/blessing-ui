<script lang="ts">
  import { BlessAvatar } from "blessing-ui";
  import { shots } from "./_data";
  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<div class="row">
  {#each sizes as s (s)}
    <BlessAvatar size={s} name="Megumi Kato" />
  {/each}
</div>
<div class="row" style="margin-top: 12px">
  <BlessAvatar name="Utaha Kasumigaoka" color="text" />
  <a href="#avatar" aria-label="Eriri's profile">
    <BlessAvatar src={shots[0].src} name="Eriri Spencer" lean size="lg" />
  </a>
  <BlessAvatar src="/missing-photo.png" name="Michiru Hyodo" />
</div>
