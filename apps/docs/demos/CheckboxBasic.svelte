<script lang="ts">
  import { BlessCheckbox } from "blessing-ui";
  let agree = $state(false);
</script>

<div class="col">
  <BlessCheckbox bind:checked={agree} description="required to continue">
    I agree to the terms
  </BlessCheckbox>
  <BlessCheckbox checked={true} indeterminate>Indeterminate</BlessCheckbox>
  <BlessCheckbox checked={true} disabled>Disabled checked</BlessCheckbox>
  <BlessCheckbox checked={false} invalid>Invalid</BlessCheckbox>
</div>
