<script lang="ts">
  import { BlessArtifactPanel, BlessButton } from "blessing-ui";

  let versions = $state([
    "Launch plan\n\n1. Beta in March for 50 studios.\n2. Launch in May.",
    "Launch plan\n\n1. Beta in March for 50 studios.\n2. Fix the top 10 bugs from the beta.\n3. Launch in May with a sound test video.",
  ]);
  let version = $state<number>();
  let writing = $state(false);
  let open = $state(true);
  // a pretend model: it writes the next version a few words at a time
  function revise() {
    const next = `${versions.at(-1)}\n4. Send a launch email to the 2,000 people on the wait list.`;
    versions.push("");
    version = undefined;
    writing = true;
    const words = next.split(" ");
    let i = 0;
    const t = setInterval(() => {
      versions[versions.length - 1] = words.slice(0, ++i).join(" ");
      if (i >= words.length) {
        clearInterval(t);
        writing = false;
      }
    }, 60);
  }
</script>

<div style="display: grid; gap: 12px">
  {#if open}
    <BlessArtifactPanel
      bind:version
      title="Launch plan"
      {versions}
      {writing}
      filename="launch-plan.txt"
      onclose={() => {
        open = false;
      }}
    />
  {/if}
  <div style="display: flex; gap: 8px">
    <BlessButton disabled={writing} onclick={revise}>Ask for an email step</BlessButton>
    {#if !open}
      <BlessButton
        variant="outline"
        onclick={() => {
          open = true;
        }}
      >
        Open the panel
      </BlessButton>
    {/if}
  </div>
</div>
