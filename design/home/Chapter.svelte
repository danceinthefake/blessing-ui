<script lang="ts">
  import { onMount, tick } from "svelte";
  import BlessDiff from "../../packages/svelte/src/components/BlessDiff.svelte";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import {
    provideExpression,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import ApiReference from "./ApiReference.svelte";
  import BlockSettings from "./BlockSettings.svelte";
  import Coast from "./Coast.svelte";

  type Decision = "accepted" | "declined";
  const original = "The train left at six.";
  const proposed = "The last train left at six.";
  let language = $state<"en" | "id">("en");
  const indonesian = $derived(language === "id");
  let { application = $bindable() }: { application: BlessExpression } = $props();
  let sectionOverride = $state<BlessExpression>();
  let componentOverride = $state<BlessExpression>();
  let motion = $state(true);
  let structure = $state(false);
  let open = $state(false);
  let title: HTMLHeadingElement;
  let actions: HTMLDivElement;
  const statusId = $props.id();
  let scenario = $state<"failed" | "unknown" | "pending">("failed");
  let decision = $state<Decision>();
  // Keep the chosen button mounted so focus and the live status do not both announce a failure.
  const choices = $derived<Decision[]>(decision ? [decision] : ["accepted", "declined"]);
  let draft = $state([original]);
  let attempts = $state<Decision[]>([]);
  let receipt = $state<Decision>();
  let finishDelivery: () => void;
  let confirmed = $state(false);
  const stage = $derived(!decision ? "review" : confirmed ? "received" : scenario);
  const saved = $derived(
    draft.length === 2
      ? indonesian
        ? "Draf pribadi 5 tersimpan."
        : "Private draft 5 saved."
      : indonesian
        ? "Revisi 4 tetap sama."
        : "Revision 4 unchanged.",
  );
  const status = $derived(
    (indonesian
      ? {
          review: "Maya hanya akan menerima keputusanmu. Drafmu tetap pribadi.",
          pending: saved + " Balasan sedang dikirim. Selesaikan simulasi untuk melihat hasilnya.",
          failed: saved + " Maya belum menerima balasanmu.",
          unknown: saved + " Status pengiriman belum diketahui. Periksa sebelum mengirim lagi.",
          received: "Maya sudah menerima keputusanmu. Ia masih memegang revisi 4.",
        }
      : {
          review: "Maya will receive only your decision. Your draft stays private.",
          pending: saved + " Reply in progress. Finish the simulation to confirm delivery.",
          failed: saved + " Maya didn’t receive your reply.",
          unknown: saved + " Delivery is unconfirmed. Check before sending again.",
          received: "Maya received your decision. She still has revision 4.",
        })[stage],
  );
  const next = $derived(
    (indonesian
      ? {
          review: "Terapkan dan balas",
          pending: "Selesaikan simulasi",
          failed: "Kirim ulang balasan",
          unknown: "Periksa pengiriman",
          received: "Mulai lagi",
        }
      : {
          review: "Apply and reply",
          pending: "Finish delivery",
          failed: "Retry reply",
          unknown: "Check delivery",
          received: "Start again",
        })[stage],
  );

  provideExpression(() => ({
    expression: sectionOverride,
    expressionMotion: motion && !structure,
  }));
  onMount(() => {
    document.title = "Maya’s edit · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });

  function choose(choice: Decision) {
    if (decision) return;
    decision = choice;
    if (choice === "accepted") draft.push(proposed);
    send(choice);
  }
  async function send(choice: Decision) {
    // The simulated mailbox accepts a decision only. A lost receipt leaves the reply there.
    attempts.push(choice);
    if (attempts.length === 1 && scenario === "failed") return;
    if (scenario === "pending") {
      // Only the simulation control releases this attempt. Appearance changes never resend it.
      await new Promise<void>((resolve) => {
        finishDelivery = resolve;
      });
      receipt = choice;
      confirmed = true;
      return;
    }
    receipt = choice;
    confirmed = attempts.length > 1;
  }
  async function advance(choice: Decision) {
    if (!decision) choose(choice);
    else if (stage === "pending") finishDelivery();
    else if (stage === "failed") send(decision);
    else if (stage === "unknown") confirmed = receipt === decision;
    else {
      decision = undefined;
      receipt = undefined;
      confirmed = false;
      attempts = [];
      draft = [original];
    }
    await tick();
    resume();
  }
  function resume() {
    actions.querySelector("button")?.focus();
  }
</script>

<main class:structure class="chapter">
  <div class="eyebrow" lang={language}>
    <i></i>{indonesian ? "Ulasan bab · Blok interaktif" : "Chapter review · Interactive block"}
  </div>
  <h1 bind:this={title} tabindex="-1" lang={language}>
    {#if indonesian}Satu <em>kata.</em>{:else}One word <em>later.</em>{/if}
  </h1>
  <BlockSettings
    bind:language
    bind:application
    bind:sectionOverride
    bind:componentOverride
    component="Diff"
    bind:motion
    bind:structure
    notice="Local simulation · No messages leave this page"
  >
    <article>
      <div class="scene"><Coast /></div>
      <div class="manuscript">
        <div class="byline">
          {indonesian ? "Bab 4" : "Chapter 4"}
          <span>
            {draft.length === 2
              ? indonesian
                ? "Draf pribadi 5"
                : "Private draft 5"
              : indonesian
                ? "Revisi 4"
                : "Revision 4"}
          </span>
        </div>
        <h2 lang="en">Two tickets</h2>
        <p lang="en">
          {draft.at(-1)} At six minutes past, I reached the platform with two tickets in my hand.
        </p>
        <p lang="en">
          On the other side of the tracks, the stationmaster was already turning out the lights.
        </p>
      </div>
    </article>

    <section class="editor">
      <div class="byline">
        Maya · Editor <span>{indonesian ? "Mengulas revisi 4" : "On revision 4"}</span>
      </div>
      <h2>{indonesian ? "“Sudah jelas dia tak bisa pulang?”" : "“Can we tell she’s stranded?”"}</h2>
      <p>
        {#if indonesian}Coba tambahkan “<span lang="en">last</span>”. Jadi jelas kenapa dia tak bisa
          menunggu kereta berikutnya.{:else}Try adding “last”. Then we know why she can’t just wait
          for the next train.{/if}
      </p>
      <BlessDiff
        expression={componentOverride}
        lang="en"
        a={original}
        b={proposed}
        mode="split"
        lineNumbers={false}
        label="One sentence"
        labelA="Original"
        labelB="Suggested"
      />
      {#if !decision}
        <label>
          {indonesian ? "Simulasi" : "Simulate"}<select bind:value={scenario}>
            <option value="failed">{indonesian ? "Balasan gagal terkirim" : "Reply fails"}</option>
            <option value="unknown">
              {indonesian ? "Konfirmasi hilang" : "Confirmation lost"}
            </option>
            <option value="pending">{indonesian ? "Tahan pengiriman" : "Hold reply"}</option>
          </select>
        </label>
      {:else}
        <div class="record">
          <strong>
            {indonesian
              ? decision === "accepted"
                ? "Saran diterima"
                : "Saran ditolak"
              : "Suggestion " + decision}
          </strong><span>
            {indonesian ? "Suntingan" : "Edits"}
            {draft.length - 1} · {indonesian ? "Percobaan kirim" : "Reply attempts"}
            {attempts.length}
          </span>
        </div>
      {/if}
      <p id={statusId} class="status" role="status">{status}</p>
      <div class="decisions" bind:this={actions}>
        {#each choices as choice (choice)}
          {@const declining = !decision && choice === "declined"}
          <BlessButton
            color={declining ? "text" : "accent"}
            variant={declining ? "outline" : "solid"}
            aria-describedby={statusId}
            onclick={() => advance(choice)}
          >
            {declining ? (indonesian ? "Tolak dan balas" : "Decline and reply") : next}
          </BlessButton>
        {/each}
      </div>
      <button class="inspect" lang="en" aria-haspopup="dialog" onclick={() => (open = true)}>
        <span aria-hidden="true">&lt;/&gt;</span> Inspect Diff
      </button>
    </section>
  </BlockSettings>
  <a class="guide-link" href="#explore">← Explore more tasks</a>
</main>

<ApiReference
  bind:open
  title="Diff API"
  returnLabel={indonesian ? "Return to chapter" : "Return to “" + next + "”"}
  {resume}
>
  <h3>Does comparing text change it?</h3>
  <p>Diff only shows the two versions. The writer decides whether to apply the edit.</p>
  <pre><code
      >&lt;BlessDiff{componentOverride ? `\n  expression="${componentOverride}"` : ""}
  a=&#123;original&#125;
  b=&#123;proposed&#125;
  mode="split"
  lineNumbers=&#123;false&#125;
  label="One sentence"
  labelA="Original"
  labelB="Suggested"
/&gt;</code
    ></pre>
  <dl>
    <dt>a and b</dt>
    <dd>
      Compare the sentence Maya read with her suggestion. Both inputs stay fixed while your private
      draft changes.
    </dd>
    <dt>mode</dt>
    <dd>
      Use <code>split</code> for columns with <code>labelA</code> and <code>labelB</code>. The
      default <code>inline</code> stacks the changes.
    </dd>
    <dt>lineNumbers</dt>
    <dd>
      Defaults to true. Here the counts refer to lines removed and added, even for a one-word edit.
    </dd>
  </dl>
  <h3>What happens next?</h3>
  <p>
    {{
      review:
        "Applying saves a new private draft. Declining keeps revision 4. Both send only the decision.",
      pending:
        "Finish delivery completes the original attempt. Changing Expression never sends a second reply.",
      failed: "Retry sends your decision again. It leaves the sentence alone.",
      unknown: "Check delivery looks up the original reply without resending it.",
      received: "Starting again clears the local simulation and restores revision 4.",
    }[stage]}
  </p>
</ApiReference>

<style>
  .chapter {
    margin: 28px var(--edge) 64px;
    overflow-wrap: anywhere;
  }
  h1 {
    font:
      800 clamp(3.1rem, 6vw, 6rem)/1.04 Inter,
      sans-serif;
    letter-spacing: -0.075em;
    margin: 16px 0;
  }
  h1:focus {
    outline: none;
  }
  em {
    font-family: var(--serif);
    font-weight: 400;
    color: var(--pink);
  }
  article {
    overflow: hidden;
    background: var(--panel);
    border-radius: 20px;
  }
  .scene {
    position: relative;
    height: clamp(180px, 20vw, 300px);
  }
  .scene::after {
    background: linear-gradient(105deg, transparent 72%, var(--panel) 72% 74%, transparent 74%);
  }
  .manuscript {
    padding: clamp(20px, 3vw, 44px);
  }
  .manuscript p {
    font: 1.25rem/1.6 var(--serif);
  }
  .manuscript p + p {
    margin-top: 12px;
  }
  .byline,
  .record,
  label,
  .decisions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    font-size: 0.875rem;
  }
  .byline,
  .record {
    justify-content: space-between;
  }
  .byline,
  label {
    font-weight: 650;
  }
  .byline span {
    color: var(--pink);
  }
  h2,
  h3 {
    font: normal clamp(2rem, 3vw, 3rem)/1.1 var(--serif);
    letter-spacing: -0.04em;
    margin: 16px 0;
  }
  h3 {
    font-size: 2rem;
  }
  .editor :global(.bless-diff) {
    margin: 24px 0;
    border-radius: 12px;
    overflow: hidden;
  }
  .editor :global(.bless-diff .bless-diff__table td.bless-diff__text) {
    font: 1.125rem/1.45 var(--serif);
    white-space: normal;
    padding: 12px;
  }
  .editor :global(.bless-diff .bless-diff__cols th) {
    padding: 12px;
  }
  .editor :global(.bless-diff__scroll:focus-visible) {
    outline-color: var(--ink);
  }
  button,
  .editor :global(.bless-button),
  select,
  .record {
    min-height: 44px;
  }
  select {
    border: 1px solid var(--edge-color);
    padding: 8px 12px;
    border-radius: 12px;
    max-width: 100%;
  }
  .status {
    margin: 12px 0 20px;
  }
  .inspect {
    margin-top: 20px;
    border-top: 1px solid var(--line);
    padding-top: 12px;
    width: 100%;
  }
  pre {
    background: #202133;
    color: white;
    padding: 16px;
    white-space: pre-wrap;
    border-radius: 12px;
    font-size: 0.875rem;
  }
  dt {
    font-weight: 700;
    color: var(--pink);
    font-family: monospace;
  }
  dd {
    margin: 0 0 12px;
  }
  :global([data-width="260px"]) .scene {
    height: 160px;
  }
  :global([data-width="260px"]) .manuscript {
    padding: 16px;
  }
  :global([data-width="260px"]) h2 {
    font-size: 2rem;
  }
  @media (max-width: 850px) {
    .scene {
      height: clamp(140px, 42vw, 240px);
    }
    .manuscript p {
      font-size: 1.125rem;
    }
  }
</style>
