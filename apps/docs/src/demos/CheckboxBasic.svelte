<script lang="ts">
import { BlessCheckbox } from "blessing-ui";
let agree = $state(false);
</script>

<div class="col"><BlessCheckbox bind:checked={agree} description="required to continue">I agree to the terms</BlessCheckbox><BlessCheckbox value={true} indeterminate>Indeterminate</BlessCheckbox><BlessCheckbox value={true} disabled>Disabled checked</BlessCheckbox><BlessCheckbox value={false} invalid>Invalid</BlessCheckbox></div>
