<script lang="ts">
  import { writeExample } from "./settings";
  import { moods } from "./moods";
  import { onMount } from "svelte";
  import type { Settings } from "./snippet";
  import { examples } from "./passages";
  import Coast from "./Coast.svelte";
  let { settings }: { settings: Settings } = $props();
  let title: HTMLHeadingElement;
  let busy = $state(false);
  let status = $state("");
  let manualLink = $state("");
  let copiedSettings = $state("");
  const example = $derived(examples[settings.topic]);
  const params = $derived(
    new URLSearchParams(
      Object.entries(settings).map(([key, value]) => [key, String(value)]),
    ).toString(),
  );
  onMount(() => {
    document.title = "Your reading list · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });
  async function copyLink() {
    if (busy) return;
    manualLink = "";
    copiedSettings = params;
    const url = new URL("#project", location.href);
    url.search = "";
    writeExample(url.searchParams, settings);
    try {
      await navigator.clipboard.writeText(url.href);
      status = "Link copied. Open it on this computer to return to these settings.";
    } catch {
      status = "Select and copy this local link manually.";
      manualLink = url.href;
    }
  }
  async function download() {
    if (busy) return;
    manualLink = "";
    copiedSettings = "";
    const snapshot = params;
    busy = true;
    status = "Preparing your project…";
    try {
      const response = await fetch("/reading-list.tar.gz?" + snapshot);
      if (!response.ok || !response.headers.get("content-type")?.includes("gzip"))
        throw new Error();
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "reading-list.tar.gz";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      status = "Download requested. Look for reading-list.tar.gz in your downloads.";
    } catch {
      status =
        "The project could not be prepared. Your settings are still here. Retry the download.";
    } finally {
      busy = false;
    }
  }
</script>

<main class="playground project">
  <div class="play-head">
    <div>
      <a class="guide-link" href="#playground">← Edit in playground</a>
      <h1 tabindex="-1" bind:this={title}>Your reading list<em>.</em></h1>
      <p>Build a Svelte app where readers can mark this passage as read and undo that choice.</p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="bench">
    <section class="paper">
      <div class="eyebrow"><i></i>{example.label}</div>
      <h2>{example.title}</h2>
      <p>{example.paragraphs[0]}</p>
      <dl>
        <div>
          <dt>Mood</dt>
          <dd>{moods[settings.mood]}</dd>
        </div>
        <div>
          <dt>Palette</dt>
          <dd>{settings.palette}</dd>
        </div>
        <div>
          <dt>Expression</dt>
          <dd>{settings.expression}</dd>
        </div>
        <div>
          <dt>Animation</dt>
          <dd>{settings.motion ? "On" : "Off"}</dd>
        </div>
        <div>
          <dt>Preview height</dt>
          <dd>{settings.height}</dd>
        </div>
        <div>
          <dt>Starts</dt>
          <dd>{settings.open ? "Expanded" : "Collapsed"}</dd>
        </div>
        <div>
          <dt>Reader</dt>
          <dd>{settings.reader ? "Enabled" : "Inline only"}</dd>
        </div>
      </dl>
      <div class="project-actions">
        <button class="primary" aria-disabled={busy} onclick={download}>Download starter ↓</button>
        <button class="guide-link" aria-disabled={busy} onclick={copyLink}>
          Copy example link
        </button>
      </div>
      <p role="status">{!copiedSettings || copiedSettings === params ? status : ""}</p>
      {#if manualLink && copiedSettings === params}
        <input
          aria-label="Local example link"
          readonly
          value={manualLink}
          onclick={(event) => event.currentTarget.select()}
        />
      {/if}
    </section>
    <section class="run">
      <div class="eyebrow">01 / Unpack</div>
      <h2>From preview to project.</h2>
      <p>
        The archive includes your <code>Excerpt.svelte</code> and a development build of Blessing UI.
        Keep the bundled package. The published 0.16.0 release lacks the Expression provider.
      </p>
      <p>
        Extract the archive into a new folder. Open a terminal in the extracted <code>
          reading-list
        </code> directory.
      </p>
      <div class="eyebrow">02 / Run</div>
      <p>
        Use Node.js 26 and pnpm. The first install needs access to the Svelte and Vite packages.
      </p>
      <pre><code
          >pnpm install
pnpm dev</code
        ></pre>
      <div class="eyebrow">03 / Check</div>
      <p>
        Open the local address Vite prints. Find <strong>{example.title}</strong> and choose
        <strong>Mark as read</strong>. The status changes for this session. Mark it unread to undo.
      </p>
      <p>
        Change the passage in <code>Excerpt.svelte</code> or edit the reading list in
        <code>App.svelte</code>. The mood and palette live in <code>index.html</code>.
      </p>
      <a href="#explore" class="guide-link">Explore another task →</a>
    </section>
  </div>
</main>

<style>
  .project .bench {
    grid-template-columns: minmax(320px, 2fr) minmax(0, 3fr);
  }
  .project .paper {
    padding: 28px;
    background: var(--panel);
  }
  .scene::after {
    content: none;
  }
  .project-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
  }
  input {
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    color: inherit;
    background: var(--canvas);
    border: 1px solid var(--secondary);
    padding: 8px;
  }
  .paper [role="status"]:empty {
    margin: 0;
  }
  h2 {
    font: normal clamp(2rem, 3vw, 3rem)/1.12 var(--serif);
    letter-spacing: -0.04em;
    margin: 16px 0;
  }
  p {
    line-height: 1.6;
    max-width: 64ch;
  }
  .run .eyebrow:not(:first-child) {
    margin-top: 32px;
  }
  .run p {
    margin: 12px 0;
  }
  dl {
    margin: 16px 0;
  }
  dl div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--line);
    font-size: 0.875rem;
  }
  dd {
    margin: 0;
    font-weight: 650;
    text-transform: capitalize;
  }
  pre {
    padding: 20px;
    border-radius: 12px;
    color: #faf9ff;
    background: #191b30;
    line-height: 1.6;
  }
  button {
    min-height: 48px;
  }
  @media (max-width: 800px) {
    .project .bench {
      grid-template-columns: 100%;
      gap: 40px;
    }
    .project .paper {
      padding: 20px;
    }
  }
</style>
