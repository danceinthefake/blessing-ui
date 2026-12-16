<script lang="ts">
  import { BlessFloatLabel, BlessInput, BlessTextarea } from "blessing-ui";
  let name = $state("");
  let mail = $state("megumi@example.com");
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessFloatLabel label="Name"><BlessInput bind:value={name} placeholder=" " /></BlessFloatLabel>
  </div>
  <div class="col">
    <BlessFloatLabel label="Email">
      <BlessInput bind:value={mail} placeholder=" " type="email" />
    </BlessFloatLabel>
  </div>
  <div class="col">
    <BlessFloatLabel label="In-field (IFTA)" variant="in"><BlessInput /></BlessFloatLabel>
  </div>
  <div class="col">
    <BlessFloatLabel label="Notes"><BlessTextarea placeholder=" " rows={2} /></BlessFloatLabel>
  </div>
</div>
