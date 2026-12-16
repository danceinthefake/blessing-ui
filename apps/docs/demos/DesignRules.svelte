<script lang="ts">
  import {
    BlessButton,
    BlessInput,
    BlessProgress,
    BlessToggle,
    BlessToggleGroup,
  } from "blessing-ui";
  let view = $state<string | undefined>("week");
  let note = $state("");
  let done = $state(60);
</script>

<div class="col">
  <div class="row">
    <BlessButton
      onclick={() => {
        done = 100;
      }}
    >
      Finish
    </BlessButton>
    <BlessButton
      variant="outline"
      onclick={() => {
        done = 60;
      }}
    >
      Reset
    </BlessButton>
    <BlessToggleGroup bind:value={view} label="View">
      <BlessToggle value="day">Day</BlessToggle>
      <BlessToggle value="week">Week</BlessToggle>
      <BlessToggle value="month">Month</BlessToggle>
    </BlessToggleGroup>
  </div>
  <BlessInput bind:value={note} placeholder="Write a line" aria-label="Note" />
  <BlessProgress value={done} label="Chapter" showValue />
</div>
