<script lang="ts">
  import { onDestroy } from "svelte";
  import {
    provideExpression,
    type BlessExpressionOptions,
    BlessAlert,
    BlessButton,
    BlessEmpty,
    BlessList,
    BlessListItem,
    BlessSkeleton,
    BlessToggle,
    BlessToggleGroup,
  } from "blessing-ui";

  let {
    expression,
    expressionMotion,
    locale = "en",
  }: BlessExpressionOptions & {
    locale?: "en" | "id";
  } = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const previews = ["loading", "empty", "error", "ready"] as const;
  type State = (typeof previews)[number];
  const projects = ["Blessing Software", "cherry blessing", "Fields Chronicle"];
  const id = $derived(locale === "id");
  const labels = $derived(
    id ? ["Memuat", "Kosong", "Gagal", "Siap"] : ["Loading", "Empty", "Error", "Ready"],
  );
  let shown = $state<State>("error");
  let region: HTMLElement;
  const empty = $derived(id ? "Belum ada proyek" : "No projects yet");
  const error = $derived(id ? "Proyek gagal dimuat" : "Couldn’t load projects");
  const loading = $derived(id ? "Memuat proyek…" : "Loading projects…");
  const ready = $derived(
    id ? `${projects.length} proyek dimuat` : `${projects.length} projects loaded`,
  );
  let announce = $state(false);
  let announcement: ReturnType<typeof setTimeout>;
  let skeleton = $state(false);
  let placeholder: ReturnType<typeof setTimeout>;
  let response: ReturnType<typeof setTimeout>;

  onDestroy(cancelRetry);

  function retry() {
    preview("loading");
    region.focus();
    // Simulate a read. Show the wait immediately and delay the placeholder.
    response = setTimeout(() => preview("ready"), 900);
  }

  function preview(next: State) {
    cancelRetry();
    shown = next;
    // Allow focus or the pressed toggle to speak first. Skip superseded previews.
    announce = false;
    announcement = setTimeout(() => (announce = true), 350);
    skeleton = false;
    if (next === "loading") placeholder = setTimeout(() => (skeleton = true), 200);
  }

  function cancelRetry() {
    clearTimeout(announcement);
    clearTimeout(placeholder);
    clearTimeout(response);
  }
</script>

<div class="states" lang={locale}>
  <p class="states__label">{id ? "Pratinjau kondisi" : "Preview state"}</p>
  <BlessToggleGroup
    bind:value={
      () => shown,
      (v) => {
        if (v) preview(v as State);
      }
    }
    label={id ? "Pratinjau kondisi" : "Preview state"}
    class="states__pick"
    data-local-state
  >
    {#each previews as state, i (state)}
      <BlessToggle value={state}>{labels[i]}</BlessToggle>
    {/each}
  </BlessToggleGroup>

  <div
    bind:this={region}
    tabindex="-1"
    aria-label={id ? "Proyek" : "Projects"}
    role="region"
    class="states__region"
  >
    <span class="states__announcement" role="status" aria-atomic="true">
      {announce ? { loading, empty, error, ready }[shown] : ""}
    </span>
    <div class="states__status">
      {shown === "loading" ? loading : shown === "ready" ? ready : ""}
    </div>
    <div aria-busy={shown === "loading"}>
      {#if shown === "loading"}
        {#if skeleton}
          {#each ["55%", "44%", "50%"] as width (width)}
            <div class="states__row"><BlessSkeleton {width} /></div>
          {/each}
        {/if}
      {:else if shown === "empty"}
        <BlessEmpty
          variant="plain"
          title={empty}
          description={id
            ? "Proyek pertama tim Anda akan muncul di sini."
            : "Your team’s first project will appear here."}
        />
      {:else if shown === "error"}
        <BlessAlert color="danger" live="none" title={error}>
          <p>{id ? "Server terlalu lama merespons." : "The server took too long to respond."}</p>
          <div class="states__actions">
            <BlessButton onclick={retry}>
              {id ? "Muat ulang proyek" : "Reload projects"}
            </BlessButton>
          </div>
        </BlessAlert>
      {:else}
        <BlessList>
          <!-- The list announces one arrival. The three rows share its cue. -->
          {#each projects as project (project)}
            <BlessListItem expressionMotion={false}>{project}</BlessListItem>
          {/each}
        </BlessList>
      {/if}
    </div>
  </div>
</div>

<style>
  .states {
    container-type: inline-size;
    box-sizing: border-box;
    max-width: 560px;
    margin: 0 auto;
    padding: var(--bless-space-6);
    color: var(--bless-color-text);
    font-family: var(--bless-font-sans);
  }
  .states p {
    margin: 0;
  }
  .states .states__label {
    margin-bottom: var(--bless-space-2);
    font-size: var(--bless-text-sm);
    color: var(--bless-color-text-muted);
  }
  .states :global(.states__pick) {
    --bless-lean: 0deg;
    box-shadow: none;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    margin-bottom: var(--bless-space-6);
  }
  .states :global(.bless-toggle) {
    justify-content: center;
    min-height: var(--bless-target-min);
    line-height: var(--bless-leading-tight);
  }
  .states :global(.bless-toggle[aria-pressed="false"]:not(:hover)) {
    border-color: var(--bless-color-field-edge);
  }
  .states :global(.bless-toggle[aria-pressed="true"] .bless-skew__inner) {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
  @container (width < 24rem) {
    .states :global(.states__pick) {
      grid-template-columns: repeat(2, 1fr);
      gap: var(--bless-space-2);
    }
    .states :global(.states__pick > .bless-toggle) {
      margin: 0;
      border-radius: var(--bless-radius-plate);
      padding-inline: var(--bless-space-1);
    }
  }
  .states :global(.bless-toggle:focus-visible) {
    outline-color: var(--bless-color-accent-text);
  }
  .states :global(.bless-empty) {
    animation: none;
  }
  .states__region {
    min-height: 12rem;
    overflow-wrap: anywhere;
  }
  .states__region:focus-visible {
    outline: 2px solid var(--bless-color-accent-text);
    outline-offset: var(--bless-space-1);
  }
  .states__announcement {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .states__status {
    font-weight: var(--bless-font-weight-bold);
    line-height: var(--bless-leading-normal);
  }
  .states__status:not(:empty) {
    margin-bottom: var(--bless-space-3);
  }
  .states__row {
    display: flex;
    align-items: center;
    height: 3rem;
  }
  .states__actions {
    margin-top: var(--bless-space-3);
  }
</style>
