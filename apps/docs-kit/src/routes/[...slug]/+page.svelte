<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.title}</title>
  <link rel="stylesheet" href={data.css} />
  {#each data.styles as href (href)}
    <link rel="stylesheet" href={href} />
  {/each}
  <link rel="stylesheet" href="/vp-icons.css" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto:wght@100;300;400;500;600&display=swap"
  />
</svelte:head>

{@html data.app}
