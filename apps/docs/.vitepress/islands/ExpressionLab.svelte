<script lang="ts">
  import { onMount } from "svelte";
  import {
    BlessButton,
    BlessCard,
    blessExpressions,
    provideExpression,
    useExpression,
    type BlessExpressionOptions,
  } from "blessing-ui";
  import Coast from "./home/Coast.svelte";

  let { lang }: { lang: string } = $props();
  const id = $derived(lang === "id");
  const levels = ["section", "button"] as const;
  let section = $state<BlessExpressionOptions>({});
  let button = $state<BlessExpressionOptions>({});
  let read = $state(false);

  // Capture the surrounding docs scope before providing the chapter's defaults.
  const app = useExpression();
  const chapter = provideExpression(() => section);
  const action = useExpression(() => button);
  const name = (value: string) => value[0].toUpperCase() + value.slice(1);
  const motion = (on: boolean) => (id ? (on ? "Aktif" : "Nonaktif") : on ? "On" : "Off");

  onMount(() => {
    const params = new URLSearchParams(location.search);
    for (const level of levels) {
      const local = level === "section" ? section : button;
      local.expression = blessExpressions.find((value) => value === params.get(level));
      const cue = params.get(level + "Motion");
      if (cue === "on" || cue === "off") local.expressionMotion = cue === "on";
    }
  });

  function updateLink() {
    const url = new URL(location.href);
    for (const level of levels) {
      const local = level === "section" ? section : button;
      const key = level + "Motion";
      if (local.expression) url.searchParams.set(level, local.expression);
      else url.searchParams.delete(level);
      if (local.expressionMotion == null) url.searchParams.delete(key);
      else url.searchParams.set(key, local.expressionMotion ? "on" : "off");
    }
    history.replaceState(history.state, "", url);
  }

  function reset() {
    section = {};
    button = {};
    updateLink();
  }
</script>

<div class="expression-lab vp-raw" data-local-state>
  <BlessCard bordered>
    {#snippet media()}<div class="scene"><Coast /></div>{/snippet}
    <div class="chapter">
      <div>
        <strong>{id ? "Bab 4, Kereta terakhir" : "Chapter 4, The last train"}</strong>
        <div role="status">
          {id ? (read ? "Sudah dibaca" : "Belum dibaca") : read ? "Read" : "Unread"}
        </div>
      </div>
      <BlessButton {...button} size="lg" onclick={() => (read = !read)}>
        {id ? (read ? "Urungkan" : "Tandai sudah dibaca") : read ? "Undo" : "Mark as read"}
      </BlessButton>
    </div>
    {#snippet footer()}
      <div class="result" aria-live="polite" aria-atomic="true">
        <span>{id ? "Tombol" : "Button"} <b>{name(action().expression)}</b></span>
        <span>{id ? "Gerak" : "Motion"} <b>{motion(action().expressionMotion)}</b></span>
        <span class="reduced">
          {id ? "Sistem menonaktifkan animasi" : "System reduced motion is active"}
        </span>
      </div>
    {/snippet}
  </BlessCard>

  <div class="application">
    <span>{id ? "Aplikasi" : "Application"} <b>{name(app().expression)}</b></span>
    <button type="button" onclick={reset}>{id ? "Atur ulang tampilan" : "Reset appearance"}</button>
  </div>
  <div class="controls">
    {#each levels as level (level)}
      {@const local = level === "section" ? section : button}
      {@const parent = level === "section" ? app() : chapter()}
      {@const label = level === "section" ? (id ? "Bagian" : "Section") : id ? "Tombol" : "Button"}
      <label>
        {id ? "Ekspresi " + label.toLowerCase() : label + " Expression"}
        <select
          name={level}
          bind:value={local.expression}
          onchange={() => queueMicrotask(updateLink)}
        >
          <option value={undefined}>{id ? "Ikuti" : "Inherit"} ({name(parent.expression)})</option>
          {#each blessExpressions as value (value)}<option {value}>{name(value)}</option>{/each}
        </select>
      </label>
      <label>
        {id ? "Gerak " + label.toLowerCase() : label + " Motion"}
        <select
          name={level + "Motion"}
          bind:value={local.expressionMotion}
          onchange={() => queueMicrotask(updateLink)}
        >
          <option value={undefined}>
            {id ? "Ikuti" : "Inherit"} ({motion(parent.expressionMotion)})
          </option>
          <option value={true}>{motion(true)}</option>
          <option value={false}>{motion(false)}</option>
        </select>
      </label>
    {/each}
  </div>
  <details>
    <summary>{id ? "Lihat konfigurasi pratinjau" : "View preview configuration"}</summary>
    <pre>provideExpression({JSON.stringify(section, null, 2)})</pre>
    <pre>BlessButton {JSON.stringify(button, null, 2)}</pre>
  </details>
</div>

<style>
  :global(.vp-doc .expression-guide > p) {
    max-width: 65ch;
    line-height: 1.5;
  }
  :global(.vp-doc .expression-guide > p > a) {
    display: inline-block;
    min-height: 44px;
    line-height: 44px;
  }
  .expression-lab {
    container-type: inline-size;
    color: var(--bless-color-text);
    font: 1rem/1.5 var(--bless-font-sans);
    margin-block: 20px;
  }
  .scene {
    height: clamp(76px, 22cqi, 152px);
    overflow: hidden;
    position: relative;
  }
  .scene :global(svg) {
    position: absolute;
    width: 100%;
    height: auto;
    top: 50%;
    transform: translateY(-64%);
  }
  .chapter,
  .application,
  .result {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 16px;
  }
  strong {
    font: 1.5rem/1.25 var(--bless-font-serif);
  }
  .chapter :global(button) {
    min-width: 12rem;
  }
  .result {
    justify-content: inherit;
    font-size: 0.875rem;
  }
  .result span + span {
    margin-inline-start: 8px;
  }
  .reduced {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .reduced {
      display: inline;
    }
  }
  .application {
    margin-block: 12px;
  }
  .controls {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 16px;
  }
  label {
    display: grid;
    gap: 4px;
    font-weight: 600;
  }
  select {
    display: block;
    width: 100%;
    min-height: 44px;
    padding-inline: 12px;
    font: 1rem/1.5 var(--bless-font-sans);
    background: var(--bless-color-surface);
    color: inherit;
    border: 1px solid var(--bless-color-field-edge);
    border-radius: 8px;
    appearance: auto;
  }
  .application button,
  summary {
    cursor: pointer;
    min-height: 44px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
  details {
    margin-block-start: 12px;
  }
  summary {
    line-height: 44px;
  }
  .expression-lab :is(button, select, summary):focus-visible {
    outline: 2px solid var(--bless-color-text);
    outline-offset: 2px;
  }
  .expression-lab pre {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    padding: 12px;
    background: var(--bless-color-surface);
    color: inherit;
  }
  @container (width < 30rem) {
    .controls {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    .chapter :global(button) {
      width: 100%;
      min-width: 0;
    }
    strong {
      font-size: 1.25rem;
    }
  }
</style>
