<script lang="ts">
  import { BlessRsvp, type BlessRsvpAnswer } from "blessing-ui";

  let answer = $state<BlessRsvpAnswer>();
  const going = [
    { name: "Ana Putri" },
    { name: "Budi Santoso" },
    { name: "Citra Dewi" },
    { name: "Dimas" },
    { name: "Eka Pratama" },
    { name: "Fajar" },
  ];
</script>

<BlessRsvp
  bind:answer
  counts={{ yes: 41, maybe: 9, no: 4 }}
  {going}
  label="Live recording of episode 50, Sat 28 Nov"
/>
