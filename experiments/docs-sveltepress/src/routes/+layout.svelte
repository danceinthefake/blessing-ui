<script>
  import "$tokens";
  let { children } = $props();
</script>
{@render children()}
<style>
  :global(.row) { display:flex; flex-wrap:wrap; gap:1rem }
  :global(.row > .col) { flex:1 1 200px; min-width:0 }
  :global(.example) { padding:1rem; background:var(--bless-color-surface); color:var(--bless-color-text); }
  :global(.example pre) { overflow:auto }
</style>
