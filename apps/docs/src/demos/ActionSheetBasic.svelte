<script lang="ts">
import { BlessActionSheet, BlessButton, useToast } from "blessing-ui";
const toastApi = useToast();
let open = $state(false);
let grid = $state(false);
const actions = [
  { label: "Share", value: "share", icon: "⇪", description: "Copy a link" },
  { label: "Download", value: "dl", icon: "⇩" },
  { label: "Rename", value: "rename", icon: "✎" },
  { label: "Delete", value: "del", icon: "×", danger: true },
];
</script>

<div class="row"><BlessButton onclick={(e) => { (() => { ((grid = false), (open = true)) })() }}>List sheet</BlessButton><BlessButton variant="outline" onclick={(e) => { (() => { ((grid = true), (open = true)) })() }}>Grid sheet</BlessButton><BlessActionSheet bind:open={open} actions={actions} grid={grid} title="Episode 3" onselect={(e) => { (() => { toastApi.toast(e.label) })() }} oncancel={(e) => { (() => { toastApi.toast('Cancelled') })() }} /></div>
