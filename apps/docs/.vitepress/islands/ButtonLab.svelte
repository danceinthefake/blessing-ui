<script lang="ts">
  import { BlessButton } from "blessing-ui";

  let { lang, source }: { lang: string; source: string } = $props();
  const id = $derived(lang === "id");
  let read = $state(false);
  let variant = $state<"solid" | "outline" | "ghost">("outline");
  let size = $state<"sm" | "md" | "lg">("md");
  let expanded = $state(false);
  const uid = $props.id();
  const code = $derived(source.replace('variant="outline"', `variant="${variant}" size="${size}"`));
</script>

<div class="button-lab demo">
  <div class="demo__preview vp-raw">
    <div class="chapter">
      <strong>{id ? "Bab 4, Kereta terakhir" : "Chapter 4, The last train"}</strong>
      <p role="status">
        {#if id}{read ? "Sudah dibaca" : "Belum dibaca"}{:else}{read ? "Read" : "Unread"}{/if}
      </p>
      <BlessButton
        {variant}
        {size}
        style={id ? "min-width: min(100%, 13.5em)" : "min-width: min(100%, 10em)"}
        onclick={() => (read = !read)}
      >
        {#if id}{read ? "Urungkan" : "Tandai sudah dibaca"}{:else}{read
            ? "Undo"
            : "Mark as read"}{/if}
      </BlessButton>
    </div>
    <div class="settings" data-local-state>
      <label>
        {id ? "Varian" : "Variant"}
        <select bind:value={variant}>
          <option>solid</option>
          <option>outline</option>
          <option>ghost</option>
        </select>
      </label>
      <label>
        {id ? "Ukuran" : "Size"}
        <select bind:value={size}>
          <option value="sm">{id ? "Kecil" : "Small"}</option>
          <option value="md">{id ? "Sedang" : "Medium"}</option>
          <option value="lg">{id ? "Besar" : "Large"}</option>
        </select>
      </label>
    </div>
  </div>
  <div class="demo__bar">
    <code>read = {String(read)}</code>
    <button
      class="demo__toggle"
      aria-expanded={expanded}
      aria-controls={uid}
      onclick={() => (expanded = !expanded)}
    >
      {#if id}{expanded ? "Tutup kode" : "Lihat kode"}{:else}{expanded
          ? "Hide code"
          : "Show code"}{/if}
    </button>
  </div>
  <div id={uid} class="demo__code" hidden={!expanded}>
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
  .button-lab .demo__preview {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
    padding: 20px;
  }
  .chapter {
    flex: 1 1 14rem;
  }
  strong {
    font:
      1.375rem/1.25 Georgia,
      serif;
  }
  p {
    margin: 4px 0 12px;
    line-height: 1.5;
    color: var(--bless-color-text-muted);
  }
  .settings {
    display: flex;
    flex: 1 1 13rem;
    gap: 12px;
  }
  label {
    display: grid;
    flex: 1;
    gap: 4px;
    font-size: 0.875rem;
  }
  select {
    appearance: auto;
    border: 1px solid var(--bless-color-field-edge);
    border-radius: 8px;
    background: var(--bless-color-bg);
    color: var(--bless-color-text);
    padding-inline: 8px;
    min-height: 44px;
    font: inherit;
  }
  .button-lab .demo__bar {
    justify-content: space-between;
  }
</style>
