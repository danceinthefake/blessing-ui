<script lang="ts">
  import { BlessTagCloud } from "blessing-ui";

  const tags = [
    { label: "svelte", weight: 48 },
    { label: "elixir", weight: 31 },
    { label: "accessibility", weight: 27 },
    { label: "tokens", weight: 12 },
    { label: "dark mode", weight: 22 },
    { label: "forms", weight: 36 },
    { label: "charts", weight: 9 },
    { label: "rtl", weight: 6 },
    { label: "motion", weight: 15 },
  ];
  let last = $state("");
</script>

<BlessTagCloud
  {tags}
  sort="label"
  onselect={(e) => {
    last = e.label;
  }}
/>
<small>picked: {last || "—"}</small>
