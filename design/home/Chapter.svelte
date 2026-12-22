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
  let expression = $state<BlessExpression>("continuity");
  let motion = $state(true);
  let open = $state(false);
  let title: HTMLHeadingElement;
  let actions: HTMLDivElement;
  let scenario = $state<"failed" | "unknown">("failed");
  let decision = $state<Decision>();
  let draft = $state([original]);
  let attempts = $state<Decision[]>([]);
  let receipt = $state<Decision>();
  let confirmed = $state(false);
  const stage = $derived(!decision ? "review" : confirmed ? "received" : scenario);
  const saved = $derived(draft.length === 2 ? "Private draft 5 saved." : "Revision 4 unchanged.");
  const status = $derived(
    {
      review: "Maya will receive only your decision. Your draft stays private.",
      failed: saved + " Maya didn’t receive your reply.",
      unknown: saved + " Delivery is unconfirmed. Check before sending again.",
      received: "Maya received your decision. She still has revision 4.",
    }[stage],
  );
  const next = $derived(
    {
      review: "Apply and reply",
      failed: "Retry reply",
      unknown: "Check delivery",
      received: "Start again",
    }[stage],
  );

  provideExpression(() => ({ expression, expressionMotion: motion }));
  onMount(() => title.focus({ preventScroll: true }));

  function choose(choice: Decision) {
    if (decision) return;
    decision = choice;
    if (choice === "accepted") draft.push(proposed);
    send(choice);
  }
  function send(choice: Decision) {
    // The simulated mailbox accepts a decision only. A lost receipt leaves the reply there.
    attempts.push(choice);
    if (attempts.length === 1 && scenario === "failed") return;
    receipt = choice;
    confirmed = attempts.length > 1;
  }
  async function advance() {
    if (!decision) choose("accepted");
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
  async function decline() {
    choose("declined");
    await tick();
    resume();
  }
  function resume() {
    actions.querySelector("button")?.focus();
  }
</script>

<main class="chapter">
  <div class="eyebrow"><i></i>Chapter review · Interactive block</div>
  <h1 bind:this={title} tabindex="-1">One word <em>later.</em></h1>
  <BlockSettings
    bind:expression
    bind:motion
    notice="Local simulation · No messages leave this page"
  />
  <div class="panels">
    <article>
      <div class="scene"><Coast /></div>
      <div class="manuscript">
        <div class="byline">
          Chapter 4 <span>{draft.length === 2 ? "Private draft 5" : "Revision 4"}</span>
        </div>
        <h2>Two tickets</h2>
        <p>
          {draft.at(-1)} At six minutes past, I reached the platform with two tickets in my hand.
        </p>
        <p>
          On the other side of the tracks, the stationmaster was already turning out the lights.
        </p>
      </div>
    </article>

    <section class="editor">
      <div class="byline">Maya · Editor <span>On revision 4</span></div>
      <h2>“Can we tell she’s stranded?”</h2>
      <p>Try adding “last”. Then we know why she can’t just wait for the next train.</p>
      <BlessDiff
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
          Simulate<select bind:value={scenario}>
            <option value="failed">Reply fails</option>
            <option value="unknown">Confirmation lost</option>
          </select>
        </label>
      {:else}
        <div class="record">
          <strong>Suggestion {decision}</strong><span>
            Edits {draft.length - 1} · Reply attempts {attempts.length}
          </span>
        </div>
      {/if}
      <p class="status" role="status">{status}</p>
      <div class="decisions" bind:this={actions}>
        <BlessButton color="accent" onclick={advance}>{next}</BlessButton>
        {#if !decision}<BlessButton variant="outline" onclick={decline}>
            Decline and reply
          </BlessButton>{/if}
      </div>
      <button class="inspect" aria-haspopup="dialog" onclick={() => (open = true)}>
        <span aria-hidden="true">&lt;/&gt;</span> Inspect Diff
      </button>
    </section>
  </div>
  <a class="guide-link" href="#explore">← Explore more tasks</a>
</main>

<ApiReference bind:open title="Diff API" returnLabel={"Return to “" + next + "”"} {resume}>
  <h3>Does comparing text change it?</h3>
  <p>Diff only shows the two versions. The writer decides whether to apply the edit.</p>
  <pre><code
      >&lt;BlessDiff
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
  .panels {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(32px, 5vw, 76px);
    align-items: start;
    margin-bottom: 24px;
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
    margin: 14px 0;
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
    padding: 10px 12px;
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
    border-radius: 10px;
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
  @media (max-width: 850px) {
    .panels {
      grid-template-columns: minmax(0, 1fr);
    }
    .scene {
      height: clamp(140px, 42vw, 240px);
    }
    .manuscript p {
      font-size: 1.125rem;
    }
  }
</style>
