<script lang="ts">
  import { BlessDowntimePicker, type BlessDowntimeReason } from "blessing-ui";

  const reasons: BlessDowntimeReason[] = [
    { id: "jam", label: "Material jam", icon: "⛔" },
    { id: "breakdown", label: "Breakdown", icon: "🔧" },
    { id: "material", label: "No material", icon: "📦" },
    { id: "quality", label: "Quality hold", icon: "🔍" },
    { id: "changeover", label: "Changeover", icon: "🔁", planned: true },
    { id: "break", label: "Break", icon: "☕", planned: true },
    { id: "cleaning", label: "Cleaning", icon: "🧽", planned: true },
  ];
  let reason = $state<string>();
  let saved = $state("");
</script>

<BlessDowntimePicker
  bind:value={reason}
  {reasons}
  machine="Press 2"
  onsave={(r, note) => (saved = note ? `${r}: ${note}` : r)}
/>{#if saved}
  <p style="margin-top: 12px">Saved: {saved}</p>
{/if}
