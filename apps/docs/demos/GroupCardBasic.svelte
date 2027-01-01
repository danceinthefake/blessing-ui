<script lang="ts">
  import { BlessGroupCard, type BlessGroupState } from "blessing-ui";
  import { art } from "./_data";

  const faces = [
    { name: "Ana Putri" },
    { name: "Budi Santoso" },
    { name: "Citra Dewi" },
    { name: "Dimas" },
    { name: "Eka" },
  ];
  let recorders = $state<BlessGroupState>("none");
  let editors = $state<BlessGroupState>("none");
</script>

<div
  style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 16px"
>
  <BlessGroupCard
    bind:state={recorders}
    name="Home recording, Indonesia"
    href="#home-recording"
    cover={art("🎙️", "f3e1e7")}
    description="Tips for rooms, mics, and editing. Share your setup and ask for help."
    members={12480}
    {faces}
  />
  <BlessGroupCard
    bind:state={editors}
    name="Podcast editors"
    href="#editors"
    cover={art("✂️", "e8f3df")}
    description="A closed room for people who edit shows for a living."
    members={842}
    faces={faces.slice(0, 2)}
    private
  />
</div>
