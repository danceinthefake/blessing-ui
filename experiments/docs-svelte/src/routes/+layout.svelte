<script>
  import "$tokens";
  import { page } from "$app/state";
  let { children } = $props();
  const lang = $derived(page.url.pathname.startsWith("/id/") ? "id" : "en");
  $effect(() => {
    document.documentElement.lang = lang;
  });
</script>

<nav aria-label="Documentation" lang="en">
  <a href="/components/button">Button</a>
  <a href="/components/markdown">Markdown</a>
  <a href="/components/markdown-preview">Markdown Preview</a>
  <a href="/guide/conventions">Conventions</a>
  <a href="/id/guide/conventions" lang="id">Konvensi</a>
</nav>
<main {lang}>
  {@render children()}
</main>

<style>
  :global(body) {
    background: var(--bless-color-bg);
    color: var(--bless-color-text);
    font: 1rem/1.65 var(--bless-font-sans);
    margin: auto;
    max-width: 64rem;
    padding: 2rem 1rem;
  }
  nav,
  :global(.row) {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  :global(.row > .col) {
    flex: 1 1 200px;
    min-width: 0;
  }
  :global(.row) {
    margin-block-end: 1rem;
  }
  :global(a) {
    color: var(--bless-color-accent-text);
  }
  :global(pre) {
    overflow: auto;
  }
  :global(p) {
    max-width: 65ch;
  }
  :global(.example) {
    background: var(--bless-color-surface);
    border-radius: var(--bless-radius);
    padding: 1.25rem;
    margin-block: 1rem;
  }
  :global(summary) {
    cursor: pointer;
    margin-top: 1rem;
  }
</style>
