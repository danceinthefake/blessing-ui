<script lang="ts">
  import { BlessButton, BlessCopyButton } from "blessing-ui";
  import Coast from "./home/Coast.svelte";
  import StoryDemo from "./home/StoryDemo.svelte";

  let { lang = "en", base = "/" }: { lang?: "en" | "id"; base?: string } = $props();
  const id = $derived(lang === "id");
  const root = $derived(base.replace(/\/$/, ""));
  const install = $derived(root + (id ? "/id/guide/install" : "/guide/install"));
  const command = "pnpm add blessing-ui";
  let demo: HTMLElement;

  function tryComponent() {
    demo.focus({ preventScroll: true });
    demo.scrollIntoView({ block: "start", behavior: "instant" });
  }
</script>

<main class="hb">
  <div class="opening">
    <div class="art"><Coast /></div>
    <div class="intro">
      <p class="eyebrow">{id ? "Pustaka komponen Svelte 5" : "Svelte 5 component library"}</p>
      <h1 lang="en">Told like<br />a <em>Story.</em></h1>
      <p class="promise" lang="en">For Everyone</p>
      <p class="lead">
        {id
          ? "Tunjukkan apa yang berubah dan apa yang bisa dilakukan selanjutnya."
          : "Show people what changed and what they can do next."}
      </p>
      <div class="actions">
        <BlessButton href={install} color="accent" size="lg">
          {id ? "Mulai" : "Get started"} <span aria-hidden="true">→</span>
        </BlessButton>
        <button onclick={tryComponent}>
          {id ? "Coba komponen" : "Try a component"} <span aria-hidden="true">↓</span>
        </button>
      </div>
    </div>
  </div>
  <section tabindex="-1" aria-labelledby="example-title" bind:this={demo}>
    <StoryDemo {id} {root} />
  </section>
  <section class="install">
    <div>
      <h2>{id ? "Mulai dengan satu tombol." : "Start with one button."}</h2>
      <div class="links">
        <a href={install}>{id ? "Panduan instalasi" : "Installation guide"}</a>
        <a href="{root}{id ? '/id' : ''}/components/">{id ? "Semua komponen" : "All components"}</a>
        <a href="{root}{id ? '/id' : ''}/blocks/">{id ? "Semua blok" : "All blocks"}</a>
      </div>
    </div>
    <div class="command">
      <code>{command}</code>
      <BlessCopyButton
        value={command}
        labels={id
          ? { copy: "Salin", copied: "Disalin", copiedLive: "Perintah disalin" }
          : undefined}
      />
    </div>
  </section>
</main>

<style>
  @import "./home/navigation.css";
  .hb {
    --canvas: #fff;
    --panel: #f8f8fc;
    --ink: #202133;
    --accent: var(--bless-color-accent-text);
    --serif: Georgia, serif;
    --edge: max(6vw, (100% - 1280px) / 2);
    background: var(--canvas);
    color: var(--ink);
    padding: 32px var(--edge) 0;
    font: 1rem/1.5 var(--vp-font-family-base);
  }
  :global([data-theme="golden"]) .hb,
  :global([data-theme="dark"]) .hb {
    --canvas: var(--bless-color-bg);
    --panel: var(--bless-color-surface);
    --ink: var(--bless-color-text);
  }
  :global([data-theme="golden"]) .hb {
    --accent: color-mix(in srgb, var(--bless-color-accent-text) 88%, black);
  }
  .opening {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }
  .art {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
  }
  .art :global(svg),
  .art::after {
    position: absolute;
    inset: auto 0 0;
    width: 100%;
    height: 100%;
  }
  .art::after {
    content: "";
    background: linear-gradient(105deg, transparent 72%, var(--canvas) 72% 74%, transparent 74%);
  }
  .intro {
    padding: 36px 0 36px 6%;
  }
  .hb :global(.eyebrow) {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 0.875rem;
    font-weight: 650;
    letter-spacing: 0.04em;
  }
  .hb :global(.eyebrow)::before {
    content: "";
    width: 28px;
    height: 4px;
    transform: skew(-10deg);
    background: var(--bless-color-accent);
  }
  h1 {
    margin: 28px 0 12px;
    font-size: clamp(4rem, 7vw, 7rem);
    font-weight: 800;
    line-height: 0.92;
    word-spacing: 0.06em;
    letter-spacing: -0.065em;
  }
  em {
    line-height: 0;
    font-family: var(--serif);
    font-weight: 400;
    color: var(--accent);
  }
  .promise {
    color: var(--accent);
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.04em;
  }
  .lead {
    margin: 20px 0 28px;
    max-width: 36rem;
  }
  .actions,
  .links,
  .command,
  .install {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 24px;
  }
  .actions :global(.bless-button),
  .actions button,
  a {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    font-size: 0.875rem;
    font-weight: 650;
    letter-spacing: normal;
  }
  .hb .actions :global(.bless-button:hover) {
    color: var(--bless-color-on-accent);
    background: var(--bless-color-accent);
  }
  .actions span {
    font-size: 1.25rem;
  }
  .hb :global(:is(button, select)) {
    cursor: pointer;
  }
  .hb :global(:focus-visible) {
    outline: 2px solid var(--ink);
    outline-offset: 4px;
  }
  .hb :global(button:not(.bless-button):hover),
  a:hover {
    text-decoration: underline;
  }
  section {
    padding: 48px 0;
    scroll-margin-top: calc(var(--vp-nav-height, 64px) + 8px);
  }
  section[tabindex] {
    margin-top: 16px;
    padding-top: 32px;
    min-height: calc(100svh - 380px);
  }
  .install {
    justify-content: space-between;
    border-top: 1px solid var(--bless-color-border);
    gap: 16px 24px;
  }
  .hb :global(h2) {
    font: normal clamp(2rem, 4vw, 4rem)/1 var(--serif);
    letter-spacing: -0.04em;
    margin: 20px 0 24px;
  }
  .install h2 {
    margin: 0 0 12px;
  }
  .links a {
    color: var(--accent);
  }
  .command {
    background: var(--panel);
    padding: 16px;
    border-radius: var(--bless-radius);
    font-size: 0.875rem;
  }
  @media (max-width: 959px) {
    section[tabindex] {
      scroll-margin-top: 8px;
      min-height: auto;
    }
  }
  @media (max-width: 800px) {
    .hb {
      padding-top: 8px;
    }
    .opening {
      display: block;
    }
    .art {
      height: min(40vw, 232px);
    }
    .art :global(svg) {
      min-height: 46vw;
    }
    .intro {
      padding: 16px 0 0;
    }
    h1 {
      font-size: clamp(3rem, 15vw, 4rem);
      margin: 12px 0;
    }
    .lead {
      margin: 12px 0 16px;
    }
    section {
      padding: 32px 0;
    }
    section[tabindex] {
      padding-top: 16px;
    }
    .actions {
      column-gap: 12px;
    }
    .actions :global(.bless-button) {
      padding-inline: 12px;
    }
  }
</style>
