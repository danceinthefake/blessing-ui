<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick } from "svelte";

  import {
    BlessAlert,
    BlessButton,
    BlessEmpty,
    BlessList,
    BlessListItem,
    BlessSkeleton,
    BlessToggle,
    BlessToggleGroup,
  } from "blessing-ui";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  type State = "loading" | "empty" | "error" | "ready";
  let shown = $state<State>("loading");
  let region = $state<HTMLElement>();
  let attempt = 0;
  // Retry removes its own button: load, then put focus on what arrived
  async function retry() {
    const request = ++attempt;
    shown = "loading";
    region?.focus();
    await new Promise((r) => setTimeout(r, 900));
    if (request !== attempt) return;
    shown = "ready";
    await tick();
    region?.focus();
  }
</script>

<div class="states">
  <BlessToggleGroup
    bind:value={
      () => shown,
      (v) => {
        if (v) {
          attempt++;
          shown = v as State;
        }
      }
    }
    label="Preview state"
    class="states__pick"
  >
    {#each ["loading", "empty", "error", "ready"] as s (s)}
      <BlessToggle value={s} size="sm">{s[0].toUpperCase() + s.slice(1)}</BlessToggle>
    {/each}
  </BlessToggleGroup>
  <div bind:this={region} tabindex="-1" aria-label="Projects" role="region" class="states__region">
    <!-- a status is read from its text, not its aria-label -->
    {#if shown === "loading"}
      <div role="status" aria-busy="true">
        <span class="states__sr">Loading projects</span>
        <BlessSkeleton width="40%" height="20px" />
        <BlessSkeleton lines={4} height="14px" style="margin-top: 16px" />
      </div>
    {:else if shown === "empty"}
      <BlessEmpty
        title="No projects yet"
        description="Create your first project to start tracking work."
      >
        <BlessButton size="sm">New project</BlessButton>{#snippet icon()}
          ◇{/snippet}
      </BlessEmpty>
    {:else if shown === "error"}
      <BlessAlert color="danger" live="alert" title="Couldn't load projects" dismissible={false}>
        The server didn't respond (504). Your work is safe.
        <div class="states__actions">
          <BlessButton size="sm" color="danger" variant="outline" onclick={retry}>
            Retry
          </BlessButton>
          <BlessButton size="sm" variant="ghost" href="#">Status page</BlessButton>
        </div>
      </BlessAlert>
    {:else}
      <BlessList>
        {#each ["Blessing Software", "cherry blessing", "Fields Chronicle"] as p (p)}
          <BlessListItem meta={"2026.09"}>{p}</BlessListItem>
        {/each}
      </BlessList>
    {/if}
  </div>
</div>

<style>
  .states__sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .states {
    max-width: 560px;
    overflow-wrap: anywhere;
    margin: 0 auto;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .states__region:focus {
    outline: none; /* focus is moved here by script to read the result, not by the user */
  }
  :global(.states__pick) {
    margin-bottom: var(--bless-space-6);
  }
  .states__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--bless-space-2);
    margin-top: var(--bless-space-3);
  }
</style>
