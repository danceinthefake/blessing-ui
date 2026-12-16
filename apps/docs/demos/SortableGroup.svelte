<script lang="ts">
  import { BlessSortable } from "blessing-ui";
  let todo = $state(["Write the intro", "Record the demo", "Proofread"]);
  let done = $state(["Pick a title"]);
</script>

<div class="row" style="align-items: stretch; max-width: 560px">
  <div style="flex: 1">
    <BlessSortable bind:value={todo} group="chores" label="To do" rowKey={(t: string) => t} />
  </div>
  <div style="flex: 1">
    <BlessSortable bind:value={done} group="chores" label="Done" rowKey={(t: string) => t} />
  </div>
</div>
