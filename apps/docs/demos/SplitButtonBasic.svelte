<script lang="ts">
  import { BlessSplitButton, useToast } from "blessing-ui";
  const toastApi = useToast();
  const items = [
    { label: "Save as…", value: "as", shortcut: "⇧⌘S" },
    { label: "Save all", value: "all" },
    { type: "separator" as const },
    { label: "Discard", value: "discard", danger: true },
  ];
</script>

<div class="row">
  <BlessSplitButton
    label="Save"
    {items}
    onclick={() => {
      toastApi.toast("Saved");
    }}
    onselect={(e) => {
      toastApi.toast("label" in e ? e.label : "");
    }}
  />
  <BlessSplitButton
    label="Export"
    variant="outline"
    size="sm"
    {items}
    onclick={() => {
      toastApi.toast("Exported");
    }}
    onselect={(e) => {
      toastApi.toast("label" in e ? e.label : "");
    }}
  />
</div>
