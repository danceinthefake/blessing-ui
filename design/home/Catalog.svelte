<script lang="ts">
  import { choice, updateView } from "./view";
  import { tick, untrack } from "svelte";
  import {
    stories,
    storyItems,
    items,
    related,
    search,
    count,
    type Item,
    type Section,
  } from "./catalog";
  import Coast from "./Coast.svelte";
  import "./catalog.css";
  import type { Mood } from "./moods";
  const preview = (item: Item) => (mood === "dark" ? item.nightPreview : item.preview);
  let { mood, section, docs }: { mood: Mood; section: Section; docs: string } = $props();
  const initial = new URLSearchParams(location.search);
  let query = $state(initial.get("q") ?? "");
  let group = $state("");
  let page = $state(0);
  let story = $state(
    Math.max(
      0,
      stories.findIndex((item) => item.slug === initial.get("task")),
    ),
  );
  let dialog: HTMLDialogElement;
  let heading = $state<HTMLHeadingElement>();
  let input: HTMLInputElement;
  let title: HTMLHeadingElement;
  let trail = $state<{ item: Item; offset: number }[]>([]);
  const current = $derived(trail.at(-1));
  const selected = $derived(current?.item);
  const hub = $derived(section === "explore");
  const browsing = $derived(hub && !query.trim() && !group);
  const groups = $derived(
    [
      ...new Set(items.filter((item) => hub || item.type === section).map((item) => item.group)),
    ].sort(),
  );
  const matches = $derived(browsing ? storyItems(stories[story]) : search(section, group, query));
  const visible = $derived(matches.slice(page * 6, page * 6 + 6));
  const label = $derived(hub ? "Explore" : section === "blocks" ? "Blocks" : "Components");
  // The parent keys the catalog by section. Restore only when that page opens.
  untrack(() => {
    group = choice("group", groups, "");
    const requested = Number(initial.get("page")) - 1;
    if (Number.isSafeInteger(requested) && requested > 0 && requested * 6 < matches.length)
      page = requested;
  });
  $effect(() => {
    document.title = label + " · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });
  $effect(() =>
    updateView({
      task: hub && story > 0 && stories[story].slug,
      group,
      q: query,
      page: page > 0 && page + 1,
    }),
  );
  async function inspect(item?: Item) {
    trail = item ? [...trail, { item, offset: 0 }] : trail.slice(0, -1);
    await tick();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    heading?.focus({ preventScroll: true });
  }
  function clear() {
    query = "";
    group = "";
    page = 0;
    input.focus();
  }
  function shortcut(event: KeyboardEvent) {
    if (
      event.key !== "/" ||
      dialog.open ||
      event.target === input ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    )
      return;
    event.preventDefault();
    input.focus();
  }
</script>

{#snippet liveBlock(item: Item)}
  {#if item.type === "blocks" && item.slug === "timesheet"}
    <a class="guide-link" href="#correction">Submit Rina’s correction →</a><br />
    <a class="guide-link" href="#timesheet">Review the extra hour →</a><br />
  {:else if (item.type === "blocks" && item.slug === "article") || item.names.includes("BlessDiff")}
    <a class="guide-link" href="#chapter">Review Maya’s edit →</a><br />
  {/if}
{/snippet}

<svelte:window onkeydown={shortcut} />
<main class="catalog">
  <div class="cover">
    <div>
      <div class="eyebrow">
        <i></i>{hub ? "For Everyone" : section === "blocks" ? "Complete examples" : "Svelte 5"}
      </div>
      <h1 tabindex="-1" bind:this={title}>{label}<em>.</em></h1>
      <p>
        {hub
          ? "Start with a task or search the whole library."
          : section === "blocks"
            ? "See how components work together in a complete page."
            : count + " components. Find a control and see where it’s used."}
      </p>
      {#if section === "components"}<a class="guide-link" href="#excerpt">
          Try the Excerpt guide →
        </a>{/if}
    </div>
    <div class="landscape"><Coast /></div>
  </div>
  <div class="tools">
    <label class="find">
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="10" cy="10" r="7" /><path d="M15 15L22 22" />
      </svg>
      <input
        type="search"
        bind:this={input}
        aria-label="Search {label}"
        placeholder={hub ? "Try “approval” or “Button”" : "Search " + section}
        bind:value={query}
        oninput={() => (page = 0)}
      />
      <kbd>/</kbd>
    </label>
    <select aria-label="Filter by group" bind:value={group} onchange={() => (page = 0)}>
      <option value="">All groups</option>
      {#each groups as g}<option>{g}</option>{/each}
    </select>
    {#if query || group}<button onclick={clear}>Reset</button>{/if}
  </div>
  {#if browsing}
    <div class="paths" role="group" aria-label="Choose a task">
      {#each stories as path, i}<button aria-pressed={i === story} onclick={() => (story = i)}>
          {path.label}
        </button>{/each}
    </div>
    <div class="story" aria-live="polite">
      <div class="story-copy">
        <h2>{stories[story].title}</h2>
        <p>{stories[story].text}</p>
        {@render liveBlock(visible[0])}
        <button class="primary" onclick={() => inspect(visible[0])}>
          Explore {visible[0].title} <span aria-hidden="true">→</span>
        </button>
      </div>
      <button
        class="shot"
        aria-label="Preview {visible[0].title}"
        onclick={() => inspect(visible[0])}
      >
        <img src={preview(visible[0])} alt="" />
      </button>
    </div>
  {/if}
  <h2 class="results" aria-live="polite">
    {browsing
      ? "Components in this block"
      : matches.length
        ? matches.length + " " + (matches.length === 1 ? "match" : "matches")
        : "No matches"}
  </h2>
  {#if !matches.length}
    <p>
      Try a shorter name or reset the filters.{#if !hub}
        <a href="#explore">Explore all tasks</a>{/if}
    </p>
  {/if}
  <div class="tiles">
    {#each browsing ? visible.slice(1) : visible as item}
      <button class="tile" onclick={() => inspect(item)}>
        {#if item.preview}<img src={preview(item)} alt="" />{/if}
        <span class="kind">
          {#if hub && !browsing}{item.type === "blocks" ? "Block" : "Component"} in
          {/if}{item.group}
        </span>
        <strong>{item.title} <span aria-hidden="true">↗</span></strong>
        <span class="description">{item.summary}</span>
        {#if item.names.length > 1}<span class="kind">
            Includes {item.names.slice(1).join(", ")}
          </span>{/if}
      </button>
    {/each}
  </div>
  {#if matches.length > 6}
    <div class="pager">
      <button disabled={!page} onclick={() => page--}>← Previous</button>
      <span role="status">{page + 1} / {Math.ceil(matches.length / 6)}</span>
      <button disabled={(page + 1) * 6 >= matches.length} onclick={() => page++}>Next →</button>
    </div>
  {/if}
</main>
<dialog class="detail" bind:this={dialog} aria-labelledby="entry" onclose={() => (trail = [])}>
  {#if selected}
    <div class="detail-bar">
      {#if trail.length > 1}<button onclick={() => inspect()}>← Back</button>{:else}<span>
          {selected.group}
        </span>{/if}
      <button onclick={() => dialog.close()}>Close ×</button>
    </div>
    <h2 id="entry" bind:this={heading} tabindex="-1">{selected.title}</h2>
    <p>{selected.summary}</p>
    {#if selected.preview}<img
        src={preview(selected)}
        alt="{selected.title} block preview"
      />{:else}<code>{selected.names.join(", ")}</code>{/if}
    {@render liveBlock(selected)}
    {#if selected.slug}<a
        class="primary"
        href={docs + selected.type + "/" + selected.slug}
        target="_blank"
        rel="noopener"
      >
        Open {selected.type === "blocks" ? "block" : "guide"} ↗
      </a>
    {:else}<a class="primary" href="#excerpt">Try the Excerpt guide →</a>{/if}
    {@const connections = related(selected)}
    {#if current && connections.length}
      <h3>{selected.preview ? "Components used" : "Used in these blocks"}</h3>
      <div class="links">
        {#each connections.slice(current.offset, current.offset + 6) as connected}<button
            onclick={() => inspect(connected)}
          >
            {connected.title}
          </button>{/each}
      </div>
      {#if connections.length > 6}
        <div class="pager">
          <button disabled={!current.offset} onclick={() => current && (current.offset -= 6)}>
            ← Previous
          </button>
          <span role="status">{current.offset / 6 + 1} / {Math.ceil(connections.length / 6)}</span>
          <button
            disabled={current.offset + 6 >= connections.length}
            onclick={() => current && (current.offset += 6)}
          >
            Next →
          </button>
        </div>
      {/if}
    {/if}
  {/if}
</dialog>
