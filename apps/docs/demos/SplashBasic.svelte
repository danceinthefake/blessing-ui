<script lang="ts">
  import { BlessButton, BlessSplash, BlessText } from "blessing-ui";
  let key = $state(0);
  function replay() {
    localStorage.removeItem("bless-docs-splash");
    key++;
  }
</script>

{#key key}
  <BlessSplash once="bless-docs-splash" duration={1500}>
    <BlessText
      as="p"
      size="display"
      weight="thin"
      leading="none"
      style="transform: skewX(var(--bless-lean))"
    >
      Blessing
    </BlessText>
  </BlessSplash>
{/key}
<div class="row">
  <BlessText as="p" size="sm" muted>Shown once per visitor (localStorage key).</BlessText>
  <BlessButton size="sm" variant="outline" onclick={replay}>Replay</BlessButton>
</div>
