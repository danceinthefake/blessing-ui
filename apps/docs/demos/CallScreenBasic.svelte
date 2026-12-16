<script lang="ts">
  import { BlessCallScreen, type BlessCallPerson } from "blessing-ui";
  import { art } from "./_data";

  // a planning call; in a real app the video snippet holds a <video> with the stream of each person
  const people: BlessCallPerson[] = [
    { id: "ana", name: "Ana Putri", speaking: true },
    { id: "budi", name: "Budi Santoso", muted: true },
    { id: "citra", name: "Citra Dewi", cameraOff: true },
    { id: "dimas", name: "Dimas", muted: true, cameraOff: true },
  ];
  const frames: Record<string, string> = {
    ana: art("👩🏻", "3b3f4a"),
    budi: art("👨🏽", "41463b"),
  };
  let muted = $state(false);
  let camera = $state(true);
  let sharing = $state(false);
  let left = $state(false);
</script>

{#if left}
  <p>You left the call.</p>
{:else}
  <BlessCallScreen
    bind:muted
    bind:camera
    bind:sharing
    {people}
    elapsed="12:04"
    onleave={() => {
      left = true;
    }}
  >
    {#snippet video({ person })}
      {#if frames[person.id]}
        <img src={frames[person.id]} alt="" />
      {/if}
    {/snippet}
  </BlessCallScreen>
{/if}
