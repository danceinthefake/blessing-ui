<script lang="ts">
  import { BlessToggle, BlessToggleGroup } from "blessing-ui";
  let align = $state<string | undefined>("left");
  let fmt = $state<string[]>(["b", "i"]);
</script>

<div class="row">
  <BlessToggleGroup bind:value={align} label="Align">
    <BlessToggle value="left" label="Align left">L</BlessToggle>
    <BlessToggle value="center" label="Align centre">C</BlessToggle>
    <BlessToggle value="right" label="Align right">R</BlessToggle>
  </BlessToggleGroup>
  <BlessToggleGroup bind:value={fmt} type="multiple" label="Format">
    <BlessToggle value="b" label="Bold">B</BlessToggle>
    <BlessToggle value="i" label="Italic">I</BlessToggle>
    <BlessToggle value="u" label="Underline">U</BlessToggle>
  </BlessToggleGroup>
  <small>align: {align} · fmt: {JSON.stringify(fmt, null, 2)}</small>
</div>
