<script lang="ts">
  import { writeExample } from "./settings";
  import { moods } from "./moods";
  import { onMount } from "svelte";
  import { createPressGuard } from "../../packages/svelte/src/runes/press";
  import type { Settings } from "./snippet";
  import { examples } from "./passages";
  import Coast from "./Coast.svelte";
  let { settings }: { settings: Settings } = $props();
  let title: HTMLHeadingElement;
  type Action = "copy" | "download";
  let pending = $state.raw<{ action: Action; controller: AbortController }>();
  const preparing = $derived(pending?.action === "download");
  const presses = { download: createPressGuard(), copy: createPressGuard() };
  let downloadButton: HTMLButtonElement;
  let cancelButton = $state<HTMLButtonElement>();
  let status = $state("");
  let manualLink = $state("");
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
  // A request belongs to this visit and this exact selection, even if we
  // later switch back to the same values.
  $effect(() => {
    params;
    return resetRequest;
  });

  function resetRequest() {
    pending?.controller.abort();
    if (pending?.action === "download")
      status = "Settings changed. No download started. Download the updated starter.";
    else if (pending?.action === "copy")
      status = "Settings changed. Copy the link again for this example.";
    else status = "";
    pending = undefined;
    manualLink = "";
  }

  function preventRepeat(event: KeyboardEvent) {
    if ((event.key === "Enter" || event.key === " ") && (event.repeat || pending))
      event.preventDefault();
  }

  function cancelDownload() {
    if (pending?.action !== "download") return;
    pending.controller.abort();
    pending = undefined;
    status = "Download canceled. Your settings are unchanged.";
    downloadButton.focus();
  }

  async function request(action: Action, event: MouseEvent) {
    if (pending || presses[action].blocked(event)) return;
    const controller = new AbortController();
    pending = { action, controller };
    manualLink = "";
    try {
      if (action === "copy") await copyLink(controller.signal);
      else await download(controller.signal);
    } finally {
      if (!controller.signal.aborted) {
        pending = undefined;
        if (document.activeElement === cancelButton) downloadButton.focus();
      }
    }
  }

  async function copyLink(signal: AbortSignal) {
    status = "Copying example link…";
    const url = new URL("#project", location.href);
    url.search = "";
    writeExample(url.searchParams, settings);
    try {
      await navigator.clipboard.writeText(url.href);
      if (!signal.aborted)
        status = "Link copied. Open it on this computer to return to these settings.";
    } catch {
      if (signal.aborted) return;
      status = "Select and copy this local link manually.";
      manualLink = url.href;
    }
  }

  async function download(signal: AbortSignal) {
    status = "Preparing your project…";
    try {
      const response = await fetch("/reading-list.tar.gz?" + params, { signal });
      if (!response.ok || !response.headers.get("content-type")?.includes("gzip"))
        throw new Error();
      const blob = await response.blob();
      if (signal.aborted) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "reading-list.tar.gz";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      status = "Download requested. Look for reading-list.tar.gz in your downloads.";
    } catch {
      if (signal.aborted) return;
      status =
        "The project could not be prepared. Your settings are still here. Retry the download.";
    }
  }
</script>

<main class="playground project">
  <div class="play-head">
    <div>
      <a class="guide-link" href="#playground">← Edit in playground</a>
      <h1 tabindex="-1" bind:this={title}>Your reading list<em>.</em></h1>
      <p>Build a Svelte app to mark passages as read or unread.</p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="bench">
    <section class="paper">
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
        <button
          bind:this={downloadButton}
          class="primary"
          aria-disabled={!!pending}
          aria-busy={preparing || undefined}
          onpointerdown={(e) => presses.download.begin(e, !!pending)}
          onkeydown={preventRepeat}
          onclick={(e) => request("download", e)}
        >
          Download starter ↓
        </button>
        <button
          class="guide-link"
          aria-disabled={!!pending}
          tabindex={preparing ? -1 : undefined}
          onpointerdown={(e) => presses.copy.begin(e, !!pending)}
          onkeydown={preventRepeat}
          onclick={(e) => request("copy", e)}
        >
          Copy example link
        </button>
      </div>
      <div class="request-result">
        <p role="status">{status}</p>
        {#if preparing}
          <button
            bind:this={cancelButton}
            class="guide-link"
            aria-label="Cancel download"
            onclick={cancelDownload}>Cancel</button
          >
        {/if}
      </div>
      {#if manualLink}
        <input
          aria-label="Local example link"
          readonly
          value={manualLink}
          onclick={(event) => event.currentTarget.select()}
        />
      {/if}
    </section>
    <section class="run">
      <h2>Run the starter</h2>
      <p>
        Extract <code>reading-list.tar.gz</code> into a new folder. Open a terminal in
        <code>reading-list</code>.
      </p>
      <p>
        Keep the bundled development build of Blessing UI. The published 0.16.0 release lacks the
        Expression provider.
      </p>
      <p>
        Use Node.js 26 and pnpm. The first install needs access to the Svelte and Vite packages.
      </p>
      <pre><code
          >pnpm install
pnpm dev</code
        ></pre>
      <h3>Check your reading list</h3>
      <p>
        Open the local address Vite prints. Find <strong>{example.title}</strong> and choose
        <strong>Mark as read</strong>. Choose <strong>Mark as unread</strong> to undo.
        Reloading the app also clears the mark.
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
    grid-template-columns: minmax(416px, 5fr) minmax(0, 6fr);
  }
  .project .paper {
    padding: 28px;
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
  .request-result {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 12px;
    min-height: 52px;
  }
  .request-result [role="status"] {
    margin: 0;
  }
  button[aria-disabled="true"] {
    cursor: progress;
  }
  h2 {
    font: normal clamp(2rem, 3vw, 3rem)/1.12 var(--serif);
    letter-spacing: -0.04em;
    margin: 0 0 12px;
  }
  p {
    line-height: 1.6;
    max-width: 64ch;
  }
  h3 {
    margin-top: 24px;
  }
  .run p {
    margin: 12px 0;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, max(6.25rem, 22%)), 1fr));
    gap: 12px 8px;
    margin: 20px 0;
    padding: 16px 0;
    border-block: 1px solid var(--line);
    font-size: 0.875rem;
  }
  dt {
    color: var(--secondary);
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
  @media (max-width: 920px) {
    .project .bench {
      grid-template-columns: 100%;
      gap: 48px;
    }
    .project .paper {
      padding: 20px;
    }
  }
  @media (max-width: 480px) {
    .play-head h1 {
      font-size: clamp(2rem, 10vw, 3rem);
    }
    dl {
      gap: 8px;
      margin: 16px 0;
      padding: 12px 0;
    }
  }
</style>
