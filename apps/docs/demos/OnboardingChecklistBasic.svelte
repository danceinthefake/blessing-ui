<script lang="ts">
  import { BlessOnboardingChecklist, type BlessChecklistItem } from "blessing-ui";

  const items: BlessChecklistItem[] = [
    {
      id: "profile",
      label: "Fill in your profile",
      description: "A name and a photo",
      action: "Open",
    },
    { id: "invite", label: "Invite a teammate" },
    { id: "page", label: "Publish your first page", action: "Start" },
  ];
  let done = $state<string[]>(["invite"]);
  let last = $state("");
</script>

<div class="col">
  <BlessOnboardingChecklist
    bind:done
    {items}
    onselect={(it) => (last = `Go to “${it.label}”`)}
    onfinish={() => {
      last = "Everything done!";
    }}
  />
  <p style="margin: 0" aria-live="polite">{last}</p>
</div>
