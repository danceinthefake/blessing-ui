<script lang="ts">
  import { createPressGuard } from "../../packages/svelte/src/runes/press";

  let {
    text,
    filename,
    active = true,
  }: { text: string; filename?: string; active?: boolean } = $props();
  let source = $state<HTMLElement>();
  let pending = $state(false);
  let result = $state<"idle" | "copied" | "manual">("idle");
  let revision = 0;
  const press = createPressGuard();
  const subject = $derived(filename ? "code" : "command");

  // A browser prompt may outlive an edit, including an edit followed by undo.
  $effect(() => {
    text;
    active;
    revision++;
    result = "idle";
  });

  async function copy(event: MouseEvent) {
    if (pending || press.blocked(event)) return;
    if (result === "manual") {
      const selection = window.getSelection();
      if (source) selection?.selectAllChildren(source);
      return;
    }

    const started = revision;
    pending = true;
    try {
      await navigator.clipboard.writeText(text);
      if (revision === started) result = "copied";
    } catch {
      if (revision === started) result = "manual";
    } finally {
      pending = false;
    }
  }
</script>

{#snippet action()}
  <button
    type="button"
    aria-live="polite"
    aria-disabled={pending}
    onpointerdown={(event) => press.begin(event, pending)}
    onkeydown={(event) => {
      if ((event.repeat || pending) && (event.key === " " || event.key === "Enter"))
        event.preventDefault();
    }}
    onclick={copy}
  >
    {#if pending}
      Copying…
    {:else if result === "manual"}
      Select {subject}
    {:else if result === "copied"}
      Copied
    {:else}
      {filename ? "Copy code" : "Copy"}
    {/if}
  </button>
  {#if result === "manual"}
    <span role="status">
      Copy blocked. Select the {subject}, then use your device’s Copy command.
    </span>
  {/if}
{/snippet}

{#if filename}
  <div class="source">
    <div>
      <span>{filename}</span>
      {@render action()}
    </div>
    <pre><code bind:this={source}>{text}</code></pre>
  </div>
{:else}
  <div class="command">
    <code bind:this={source}>{text}</code>
    {@render action()}
  </div>
{/if}

<style>
  [role="status"] {
    flex-basis: 100%;
    font-weight: normal;
    line-height: 1.5;
    padding-bottom: 8px;
  }
  .command {
    row-gap: 8px;
  }
</style>
