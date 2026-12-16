<script lang="ts">
  import { BlessInput, BlessQrCode } from "blessing-ui";
  import { encode } from "uqr";
  let text = $state("https://www.saenai.tv/");
  const matrix = $derived(encode(text, { ecc: "M" }).data);
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessInput bind:value={text} placeholder="text or URL" aria-label="Text to encode" />
    <small>{matrix.length}×{matrix.length} modules, ECC M</small>
  </div>
  <BlessQrCode {matrix} value={text} />
  <BlessQrCode {matrix} value={text} size={120} frame />
</div>
