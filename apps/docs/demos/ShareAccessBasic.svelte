<script lang="ts">
  import { BlessShareAccess, type BlessAccessRole, type BlessSharePerson } from "blessing-ui";

  let people = $state<BlessSharePerson[]>([
    { id: "1", name: "Ana Putri", email: "ana@example.com", role: "owner" },
    { id: "2", name: "Budi Santoso", email: "budi@example.com", role: "edit" },
    { id: "3", name: "Sari Wulandari", email: "sari@example.com", role: "comment" },
  ]);
  let linkAccess = $state<"restricted" | BlessAccessRole>("restricted");
  const invite = (email: string, role: BlessAccessRole) =>
    people.push({ id: email, name: email.split("@")[0]!, email, role });
</script>

<BlessShareAccess
  bind:people
  bind:linkAccess
  link="https://example.com/docs/q4-plan"
  oninvite={invite}
/>
