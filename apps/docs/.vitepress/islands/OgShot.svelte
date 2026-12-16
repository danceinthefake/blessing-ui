<script lang="ts">
  // The browser frame with the hero picture on the social card page (og.md).
  import { BlessMockup } from "blessing-ui";

  let { src }: { src: string } = $props();
</script>

<BlessMockup type="browser" title="ui.blessing.id" class="og__shot">
  <img {src} alt="" />
</BlessMockup>
