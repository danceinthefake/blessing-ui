<script lang="ts">
  import { BlessSpeedDial, useToast } from "blessing-ui";
  const toastApi = useToast();
  const actions = [
    { label: "New post", value: "post", icon: "✎" },
    { label: "Upload", value: "up", icon: "⇪", color: "accent" as const },
    { label: "Delete", value: "del", icon: "×", color: "danger" as const },
  ];
</script>

<div class="row" style="gap: 48px; align-items: flex-end; min-height: 200px">
  <BlessSpeedDial
    {actions}
    inline
    onselect={(e) => {
      toastApi.toast(e.label);
    }}
  />
  <BlessSpeedDial
    {actions}
    direction="right"
    color="text"
    inline
    onselect={(e) => {
      toastApi.toast(e.label);
    }}
  />
</div>
