<script lang="ts">
  import {
    BlessExcerpt,
    blessExpressions,
    type BlessExpression,
    type BlessExcerptLabels,
  } from "blessing-ui";

  let {
    lang,
    passage,
    source,
    title,
    subtitle,
    labels,
    paragraphs,
  }: {
    lang: string;
    passage: "chapter" | "handover";
    source: string;
    title: string;
    subtitle: string;
    labels: Partial<BlessExcerptLabels>;
    paragraphs: string[];
  } = $props();

  const id = $derived(lang === "id");
  const anchor = $derived("excerpt-" + passage);
  const heights = ["7rem", "8rem", "9rem", "11rem"];
  let open = $state(false);
  let customizing = $state(false);
  let expanded = $state(false);
  let preview: HTMLElement;
  let height = $state("8rem");
  let expression = $state<BlessExpression | undefined>();
  let expressionMotion = $state<boolean | undefined>();
  let reader = $state(true);

  const code = $derived.by(() => {
    const options = [`maxHeight="${height}"`];
    if (!reader) options.push("reader={false}");
    if (expression) options.push(`expression="${expression}"`);
    if (expressionMotion !== undefined) options.push(`expressionMotion={${expressionMotion}}`);
    return source
      .replace("$state(false)", `$state(${open})`)
      .replace('maxHeight="8rem"', options.join("\n  "));
  });

  $effect(() => {
    // An old clipboard response belongs to the previous example, even after undo.
    void code;
    preview.dispatchEvent(new Event("examplechange", { bubbles: true }));
  });

  function reset() {
    height = "8rem";
    expression = undefined;
    expressionMotion = undefined;
    reader = true;
  }

  function showPassage() {
    preview.focus({ preventScroll: true });
    preview.scrollIntoView({ block: "start" });
  }
</script>

<div class="excerpt-lab demo" data-local-state>
  <div
    class="demo__preview demo__preview--padded vp-raw"
    id={anchor}
    tabindex="-1"
    bind:this={preview}
    role="group"
    aria-label={title}
  >
    <BlessExcerpt
      {title}
      {subtitle}
      {labels}
      maxHeight={height}
      alwaysControls
      {reader}
      {expression}
      {expressionMotion}
      bind:open
    >
      {#each paragraphs as paragraph (paragraph)}
        <p>{paragraph}</p>
      {/each}
    </BlessExcerpt>
    <p role="status"><code>open = {String(open)}</code></p>
  </div>
  <div class="demo__bar">
    <button
      type="button"
      data-customize
      aria-expanded={customizing}
      aria-controls={anchor + "-settings"}
      onclick={() => (customizing = !customizing)}
    >
      {id ? "Sesuaikan" : "Customize"}
    </button>
    <button
      type="button"
      class="demo__toggle"
      aria-expanded={expanded}
      aria-controls={anchor + "-code"}
      onclick={() => (expanded = !expanded)}
    >
      {#if id}{expanded ? "Tutup kode" : "Lihat kode"}{:else}{expanded
          ? "Hide code"
          : "Show code"}{/if}
    </button>
  </div>
  <div
    id={anchor + "-settings"}
    hidden={!customizing}
    class="options"
    role="group"
    aria-label={title}
  >
    <div class="fields">
      <label>
        Expression
        <select bind:value={expression}>
          <option value={undefined}>{id ? "Ikuti halaman" : "Follow page"}</option>
          {#each blessExpressions as name (name)}
            <option value={name}>{name[0].toUpperCase() + name.slice(1)}</option>
          {/each}
        </select>
      </label>
      <label>
        {id ? "Animasi Expression" : "Expression motion"}
        <select bind:value={expressionMotion}>
          <option value={undefined}>{id ? "Ikuti halaman" : "Follow page"}</option>
          <option value={true}>{id ? "Aktif" : "On"}</option>
          <option value={false}>{id ? "Nonaktif" : "Off"}</option>
        </select>
      </label>
      <label>
        {id ? "Tinggi ringkasan" : "Preview height"}
        <select bind:value={height}>
          {#each heights as size (size)}<option>{size}</option>{/each}
        </select>
      </label>
      <label class="reader">
        <input type="checkbox" bind:checked={reader} />
        {id ? "Mode baca" : "Focused reader"}
      </label>
    </div>
    <div role="status">
      {#if !reader}
        {id
          ? "Teks hanya bisa diperluas di halaman ini."
          : "Readers can only expand the passage in place."}
      {:else if open}
        {id
          ? "Ringkas teks untuk melihat perubahan tinggi."
          : "Collapse the passage to see the preview height."}
      {/if}
      <span class="reduced">
        {id ? "Perangkat Anda membatasi animasi." : "Your device limits motion."}
      </span>
    </div>
    <div class="actions">
      <button type="button" onclick={showPassage}>{id ? "Lihat teks" : "View passage"}</button>
      <button type="button" onclick={reset}>{id ? "Atur ulang" : "Reset settings"}</button>
    </div>
  </div>
  <div id={anchor + "-code"} class="demo__code" hidden={!expanded}>
    <div class="language-svelte install-code">
      <div class="code-tools">
        <span>Svelte</span><span role="status"></span>
        <button aria-label={id ? "Salin kode" : "Copy code"}>{id ? "Salin" : "Copy"}</button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  </div>
</div>

<style>
  .demo__preview {
    scroll-margin-top: 8rem;
  }
  .excerpt-lab .demo__bar {
    justify-content: space-between;
  }
  .options {
    padding: 12px 16px;
    line-height: 1.5;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
    gap: 12px;
  }
  label {
    display: grid;
    gap: 4px;
    font-size: 0.875rem;
  }
  select {
    appearance: auto;
    min-width: 0;
    border: 1px solid var(--bless-color-field-edge);
    border-radius: 8px;
    background: var(--bless-color-bg);
    color: var(--ink);
    padding-inline: 8px;
    font: inherit;
  }
  select,
  button,
  .reader {
    min-height: 44px;
  }
  .reader,
  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .reader {
    align-self: end;
    cursor: pointer;
  }
  input {
    appearance: auto;
    width: 20px;
    height: 20px;
  }
  .actions {
    flex-wrap: wrap;
    justify-content: space-between;
  }
  .options [role="status"] {
    margin-top: 12px;
    font-size: 0.875rem;
  }
  .reduced {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .reduced {
      display: block;
    }
  }
  button {
    color: var(--ink);
    font-size: 0.875rem;
    font-weight: 700;
  }
  button:hover {
    text-decoration: underline;
  }
  :is(input, button, .demo__preview):focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }
</style>
