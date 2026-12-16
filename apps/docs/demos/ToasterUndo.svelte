<script lang="ts">
  import { BlessButton, useToast } from "blessing-ui";
  const toastApi = useToast();
  let files = $state(["plot.md", "route-a.md", "route-b.md"]);
  function remove(i: number) {
    const [name] = files.splice(i, 1);
    // do it now, offer the way back — no "are you sure?"
    toastApi.toast({
      title: `Deleted ${name}`,
      action: { label: "Undo", onClick: () => files.splice(i, 0, name) },
    });
  }
</script>

<ul class="files">
  {#each files as f, i (f)}
    <li>
      {f}
      <BlessButton
        size="sm"
        variant="outline"
        aria-label={`Delete ${f}`}
        onclick={() => {
          remove(i);
        }}
      >
        Delete
      </BlessButton>
    </li>
  {/each}
  {#if !files.length}
    <li>No files.</li>
  {/if}
</ul>

<style>
  .files {
    display: grid;
    gap: var(--bless-space-2);
    max-width: 320px;
    padding: 0;
    list-style: none;
  }
  .files li {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
</style>
