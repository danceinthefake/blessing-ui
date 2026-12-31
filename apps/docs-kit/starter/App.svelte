<script>
  import Reading from "./Reading.svelte";
  import labels from "./labels.json";
  import { BlessButton } from "blessing-ui";

  let read = $state(false);
</script>

<main>
  <p>{labels.list}</p>
  <h1>{labels.heading}</h1>
  <Reading />
  <footer>
    <div>
      <div role="status">{read ? labels.read : labels.unread}</div>
      <small id="reset">{labels.reset}</small>
    </div>
    <BlessButton size="lg" variant="outline" aria-describedby="reset" onclick={() => (read = !read)}>
      {read ? labels.undo : labels.mark}
    </BlessButton>
  </footer>
</main>

<style>
  :global(body) {
    margin: 0;
    color: var(--bless-color-text);
    background: var(--bless-color-bg);
    font-family: var(--bless-font-sans);
    line-height: 1.6;
  }
  :global(*) {
    box-sizing: border-box;
  }
  main {
    max-width: 40rem;
    margin: 8vh auto;
    padding: 1.25rem;
  }
  h1 {
    font: 3rem/1.1 var(--bless-font-serif);
    margin: 0 0 2.5rem;
  }
  main > p {
    font-weight: bold;
    color: var(--bless-color-accent-text);
  }
  [role="status"] {
    font-weight: bold;
  }
  footer :global(button) {
    min-width: min(100%, 13.5rem);
  }
  footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 1.5rem;
  }
</style>
