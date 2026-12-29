<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import {
    BlessButton,
    BlessCard,
    blessExpressions,
    provideExpression,
    type BlessExpression,
  } from "blessing-ui";

  let { id, root }: { id: boolean; root: string } = $props();
  const stories = $derived(
    id
      ? [
          {
            name: "Bab",
            title: "Bab 4, Kereta terakhir",
            send: "Kirim untuk ditinjau",
            draft: "Kirim revisi 4 kepada Maya untuk ditinjau. Catatan Anda tetap pribadi.",
            saved: "Revisi 4 tersimpan. Permintaan belum sampai ke Maya.",
            delivered: "Maya menerima revisi 4 untuk ditinjau. Catatan Anda tetap pribadi.",
          },
          {
            name: "Jam kerja",
            title: "Rina · 23 jam pada pekan 16 Mei",
            send: "Minta persetujuan",
            draft: "Kirim laporan jam kerja Rina kepada Bayu untuk disetujui.",
            saved: "Jam kerja tersimpan. Permintaan belum sampai ke Bayu.",
            delivered: "Bayu menerima laporan 23 jam kerja Rina. Persetujuan masih tertunda.",
          },
        ]
      : [
          {
            name: "Chapter",
            title: "Chapter 4, The last train",
            send: "Send for review",
            draft: "Send revision 4 to Maya for review. Your notes stay private.",
            saved: "Revision 4 saved. Maya didn’t receive the request.",
            delivered: "Maya received revision 4 for review. Your notes are still private.",
          },
          {
            name: "Timesheet",
            title: "Rina · 23 hours for the week of 16 May",
            send: "Send for approval",
            draft: "Send Rina’s hours to Bayu for approval.",
            saved: "Hours saved. Bayu didn’t receive the request.",
            delivered: "Bayu received Rina’s 23 hours. Approval is pending.",
          },
        ],
  );
  type Step = "draft" | "saved" | "delivered";
  let topic = $state(0);
  let steps = $state<Step[]>(["draft", "draft"]);
  let pending = $state([false, false]);
  const timers: ReturnType<typeof setTimeout>[] = [];
  const story = $derived(stories[topic]);
  const step = $derived(steps[topic]);
  const action = $derived(
    {
      draft: story.send,
      saved: id ? "Coba kirim ulang" : "Retry delivery",
      delivered: id ? "Mulai lagi" : "Start again",
    }[step],
  );
  let expression = $state<BlessExpression>();
  let expressionMotion = $state<boolean>();
  const scope = provideExpression(() => ({ expression, expressionMotion }));
  let reference: HTMLDialogElement;
  let actions: HTMLDivElement;

  // Share the presentation, never a simulated delivery or receipt.
  let ready = $state(false);
  onMount(() => {
    const params = new URLSearchParams(location.search);
    topic = params.get("demo") === "timesheet" ? 1 : 0;
    expression = blessExpressions.find((option) => option === params.get("expression"));
    if (params.get("motion") === "off") expressionMotion = false;
    ready = true;
  });
  $effect(() => {
    if (!ready) return;
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({
      demo: topic ? "timesheet" : undefined,
      expression,
      motion: expressionMotion === false ? "off" : undefined,
    })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  });
  onDestroy(() => timers.forEach((timer) => clearTimeout(timer)));

  function advance() {
    const current = topic;
    if (pending[current]) return;
    if (step === "delivered") {
      steps[current] = "draft";
      return;
    }
    // The first attempt saves locally but fails to deliver. Retry only delivers.
    const next = step === "draft" ? "saved" : "delivered";
    pending[current] = true;
    timers[current] = setTimeout(() => {
      steps[current] = next;
      pending[current] = false;
    }, 450);
  }
  function resume() {
    reference.close();
    actions.querySelector("button")?.focus();
  }
</script>

<div class="story-demo">
  <div class="story-settings">
    <p class="eyebrow">{id ? "Contoh interaktif" : "Live example"}</p>
    <h2 id="example-title">
      {id ? "Apa yang terjadi setelah dikirim?" : "What happens after Send?"}
    </h2>
    <label>
      {id ? "Ekspresi" : "Expression"}
      <select
        value={scope().expression}
        onchange={(event) => {
          expression = blessExpressions.find((name) => name === event.currentTarget.value);
          event.currentTarget.value = scope().expression;
        }}
      >
        {#each blessExpressions as option (option)}
          <option value={option}>{option[0].toUpperCase() + option.slice(1)}</option>
        {/each}
        {#if expression}
          <option value="">{id ? "Ikuti pengaturan situs" : "Use site setting"}</option>
        {/if}
      </select>
    </label>
    <label>
      <input
        type="checkbox"
        checked={scope().expressionMotion}
        onchange={(event) => (expressionMotion = event.currentTarget.checked)}
      />
      {id ? "Animasi ekspresi" : "Expression motion"}
    </label>
    <p>{id ? "Simulasi ini tidak mengirim data apa pun." : "Nothing leaves this preview."}</p>
  </div>
  <BlessCard class="example">
    <div class="inside">
      <div class="choices">
        {#each stories as item, i (i)}
          <button aria-pressed={topic === i} onclick={() => (topic = i)}>{item.name}</button>
        {/each}
      </div>
      <div class="message">
        <h3>{story.title}</h3>
        <p role="status" aria-atomic="true">{story[step]}</p>
      </div>
      <div class="demo-actions" bind:this={actions}>
        <BlessButton variant="outline" color="accent" onclick={advance} loading={pending[topic]}>
          {action}
        </BlessButton>
        <button class="inspect" aria-haspopup="dialog" onclick={() => reference.showModal()}>
          <span aria-hidden="true">&lt;/&gt;</span>
          {id ? "Lihat kode Button" : "Inspect Button"}
        </button>
      </div>
    </div>
  </BlessCard>
</div>

<dialog bind:this={reference} aria-labelledby="button-title">
  <h3 id="button-title">BlessButton</h3>
  <p>{story[step]}</p>
  <p>
    {{
      draft: id
        ? "Contoh ini menyimpan pekerjaan Anda, lalu menyimulasikan kegagalan pengiriman."
        : "The first click saves your work, then simulates a delivery failure.",
      saved: id
        ? "Kirim ulang hanya mengulangi pengiriman tanpa menyimpan salinan baru."
        : "Retry only repeats delivery. It won’t save another copy.",
      delivered: id
        ? "Memulai lagi mengatur ulang contoh ini tanpa membatalkan pengiriman."
        : "Starting again resets the example. It won’t recall the delivery.",
    }[step]}
  </p>
  <pre><code
      >&lt;BlessButton
  variant="outline"
  color="accent"
  loading=&#123;pending&#125;
  onclick=&#123;advance&#125;
&gt;
  {action}
&lt;/BlessButton&gt;</code
    ></pre>
  <p>
    {id
      ? "Aplikasi Anda menangani penyimpanan dan pengiriman di dalam"
      : "Your app handles saving and delivery in"} <code>advance</code>.
  </p>
  <a href="{root}{id ? '/id' : ''}/components/button">
    {id ? "Panduan Button" : "Read the Button guide"} →
  </a>
  <button onclick={resume}>{id ? "Kembali ke" : "Return to"} “{action}”</button>
</dialog>

<style>
  .story-demo {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: center;
    gap: 48px;
  }
  .story-demo .story-settings h2 {
    max-width: 14ch;
  }
  .story-settings,
  .choices,
  .inspect,
  dialog a,
  dialog button {
    font-size: 0.875rem;
  }
  label,
  .choices,
  .demo-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    font-weight: 600;
  }
  label,
  button,
  select,
  .demo-actions :global(.bless-button),
  dialog a {
    min-height: 44px;
  }
  select,
  input {
    color: var(--ink);
    accent-color: var(--accent);
    background: var(--canvas);
    border: 1px solid var(--ink);
    border-radius: 8px;
    padding: 8px;
    font: inherit;
  }
  input {
    width: 20px;
    height: 20px;
    margin: 0;
  }
  label {
    width: fit-content;
    cursor: pointer;
  }
  .story-demo :global(.example) {
    background: var(--panel);
    color: var(--ink);
  }
  .inside {
    padding: 16px;
  }
  .choices {
    border-bottom: 1px solid var(--bless-color-border);
    gap: 24px;
    margin-bottom: 24px;
  }
  .choices button {
    min-width: 44px;
    border-bottom: 4px solid transparent;
  }
  .choices [aria-pressed="true"] {
    color: var(--accent);
    border-bottom-color: currentColor;
  }
  h3 {
    font-size: 1.25rem;
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: -0.03em;
  }
  .message {
    margin-bottom: 20px;
  }
  .message p {
    margin-top: 8px;
    min-height: 3lh;
    max-width: 48ch;
  }
  :global([data-bless-expression="composition"]) .message {
    outline: 1px solid var(--ink);
    outline-offset: 8px;
  }
  :global([data-bless-expression="dialogue"]) .message p {
    border-inline-start: 4px solid var(--accent);
    padding-inline-start: 12px;
  }
  :global([data-bless-expression="narration"]) .message {
    font-family: var(--serif);
    font-size: 1.125rem;
  }
  .demo-actions {
    gap: 8px 24px;
  }
  .demo-actions :global(.bless-button) {
    min-width: 12rem;
    max-width: 100%;
    border-color: var(--bless-color-text-muted);
  }
  .story-demo .demo-actions :global(.bless-button:hover:not(:active)) {
    background: var(--bless-color-surface);
    border-color: var(--accent);
  }
  .inspect span {
    margin-right: 4px;
  }
  dialog {
    color: var(--ink);
    background: var(--canvas);
    width: min(30rem, 92%);
    max-height: 90dvh;
    margin: auto;
    border-radius: var(--bless-radius);
    padding: 24px;
  }
  dialog::backdrop {
    background: rgb(0 0 0 / 0.5);
  }
  dialog p,
  pre {
    margin-block: 12px;
  }
  pre {
    white-space: pre-wrap;
    padding: 12px;
    font-size: 0.875rem;
    background: var(--panel);
  }
  dialog a,
  dialog button {
    display: flex;
    align-items: center;
    font-weight: 650;
    text-align: left;
  }
  dialog a {
    color: var(--accent);
  }
  @media (min-width: 1200px) {
    .message p {
      min-height: 2lh;
    }
  }
  @media (max-width: 800px) {
    .story-demo {
      grid-template-columns: 100%;
      gap: 24px;
    }
    .story-demo .story-settings h2 {
      max-width: none;
      margin: 12px 0 16px;
    }
    .inside {
      padding: 0;
    }
    .choices {
      margin-bottom: 16px;
    }
    .message p {
      min-height: 4lh;
    }
    .demo-actions {
      column-gap: 16px;
    }
  }
  @media (forced-colors: active) {
    .choices [aria-pressed="true"] {
      border-bottom: 4px double ButtonText;
    }
    .story-demo :global(.example) {
      border: 1px solid CanvasText;
    }
  }
</style>
