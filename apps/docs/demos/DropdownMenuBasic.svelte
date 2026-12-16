<script lang="ts">
  import { BlessButton, BlessDropdownMenu } from "blessing-ui";
  import { menu } from "./_menu";
  let checked = $state<Record<string, boolean>>({ grid: true });
  let radios = $state<Record<string, string>>({ size: "s" });
  let last = $state("");
</script>

<div class="row">
  <BlessDropdownMenu
    items={menu}
    bind:checked
    bind:radios
    onselect={(e) => {
      last = "label" in e ? e.label : "";
    }}
  >
    {#snippet trigger()}
      <BlessButton>Actions ▾</BlessButton>{/snippet}
  </BlessDropdownMenu>
  <BlessDropdownMenu items={menu} placement="bottom-end" {checked} {radios}>
    {#snippet trigger()}
      <BlessButton variant="outline">end-aligned</BlessButton>{/snippet}
  </BlessDropdownMenu>
  <small>last: {last} · checked: {JSON.stringify(checked, null, 2)} · size: {radios.size}</small>
</div>
