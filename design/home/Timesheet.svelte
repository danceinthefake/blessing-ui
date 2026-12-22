<script lang="ts">
  import { onMount, tick } from "svelte";
  import BlessApprovalFlow, {
    type BlessApprovalStep,
    type BlessDecision,
  } from "../../packages/svelte/src/components/BlessApprovalFlow.svelte";
  import ApiReference from "./ApiReference.svelte";
  import {
    provideExpression,
    blessExpressions,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import Coast from "./Coast.svelte";

  const shifts = [
    { day: "Mon 16", before: 7, after: 7 },
    { day: "Wed 18", before: 7, after: 7 },
    { day: "Fri 20", before: 8, after: 9 },
  ];
  const total = (column: "before" | "after") =>
    shifts.reduce((sum, shift) => sum + shift[column], 0);
  const hours = total("after");
  const labels = {
    title: "Timesheet decision",
    approve: "Approve " + hours + " h",
    reject: "Return to Rina",
    rejected: "Returned",
    note: "Note for Rina (optional)",
    all: "",
    waiting: () => "Bayu received the correction. Approval is pending.",
    done: "Bayu approved " + hours + " hours. Payroll still needs to process them.",
    stopped: "Bayu returned the correction to Rina. She can revise and resubmit it.",
  };
  let expression = $state<BlessExpression>("continuity");
  let motion = $state(true);
  let decision = $state<BlessDecision>("pending");
  let note = $state("");
  let open = $state(false);
  let title: HTMLHeadingElement;
  let review: HTMLElement;
  const steps = $derived<BlessApprovalStep[]>([
    { id: "week", title: "Shift review", approvers: [{ name: "Bayu", decision, note }] },
  ]);
  provideExpression(() => ({ expression, expressionMotion: motion }));
  onMount(() => title.focus({ preventScroll: true }));

  async function decide(id: string, result: "approved" | "rejected", message: string) {
    if (id !== "week" || decision !== "pending") return;
    note = message;
    decision = result;
    await tick();
    review.querySelector<HTMLButtonElement>(".restart")?.focus();
  }
  async function reset() {
    note = "";
    decision = "pending";
    await tick();
    resume();
  }
  function resume() {
    review.querySelector<HTMLElement>("textarea, .restart")?.focus();
  }
</script>

<main class="sheet">
  <header class="intro-row">
    <div>
      <div class="eyebrow"><i></i>Timesheet · Interactive block</div>
      <h1 tabindex="-1" bind:this={title}>One extra <em>hour.</em></h1>
      <p>
        Rina stayed late on Friday to finish the handover. You’re Bayu, her shift lead. Check what
        changed before you decide.
      </p>
    </div>
    <div class="scene"><Coast /></div>
  </header>

  <div class="toolbar">
    <label>
      Expression<select bind:value={expression}>
        {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
      </select>
    </label>
    <label><input type="checkbox" bind:checked={motion} /> Expression animation</label>
    <small>Local simulation · No payroll changes</small>
  </div>

  <div class="spread">
    <section>
      <h2>Rina’s week</h2>
      <table>
        <caption>16–22 May · Hours worked</caption>
        <thead>
          <tr>
            <th scope="col">Shift</th><th scope="col">Original</th><th scope="col">Revised</th>
          </tr>
        </thead>
        <tbody>
          {#each shifts as shift}
            <tr class:changed={shift.before !== shift.after}>
              <th scope="row">{shift.day}</th><td>{shift.before} h</td><td>{shift.after} h</td>
            </tr>
          {/each}
        </tbody>
        <tfoot>
          <tr><th scope="row">Total</th><td>{total("before")} h</td><td>{hours} h</td></tr>
        </tfoot>
      </table>
      <blockquote>
        “I stayed until 18:00 to hand the keys to the evening team.”<cite>
          Rina · Friday’s correction
        </cite>
      </blockquote>
    </section>
    <section class="review" bind:this={review}>
      <h2>Your decision</h2>
      <BlessApprovalFlow {steps} me="Bayu" {labels} ondecide={decide} />
      {#if decision === "pending"}
        <p class="hint">Rina will see your decision and any note you include.</p>
      {:else}
        <button class="restart" onclick={reset}>Review again</button>
      {/if}
      <button class="inspect" aria-haspopup="dialog" onclick={() => (open = true)}>
        <span aria-hidden="true">&lt;/&gt;</span> Inspect ApprovalFlow
      </button>
    </section>
  </div>
  <a class="guide-link" href="#explore">← Explore more tasks</a>
</main>

<ApiReference
  bind:open
  title="ApprovalFlow API"
  returnLabel={decision === "pending" ? "Return to note" : "Return to review"}
  {resume}
>
  <h3>
    {decision === "pending"
      ? "Who can decide?"
      : decision === "approved"
        ? "Has Rina been paid?"
        : "Can Rina try again?"}
  </h3>
  <p>
    {decision === "pending"
      ? "Bayu is the waiting reviewer. Receiving Rina’s correction leaves the decision open."
      : decision === "approved"
        ? "Approval completes the review. Payment is a separate step."
        : "Rina can submit another correction. Returning this one ends the current review."}
  </p>
  <pre><code
      >&lt;BlessApprovalFlow
  &#123;steps&#125;
  me="Bayu"
  &#123;labels&#125;
  ondecide=&#123;decide&#125;
/&gt;</code
    ></pre>
  <dl>
    <dt>steps</dt>
    <dd>
      One review step. Bayu’s decision is <code>{decision}</code>. The label “Returned” represents
      <code>rejected</code>.
    </dd>
    <dt>me</dt>
    <dd>
      Shows actions for the named approver while their step is pending. The application must check
      permission.
    </dd>
    <dt>labels</dt>
    <dd>Names the recipient and tells the reviewer what follows each decision.</dd>
    <dt>ondecide</dt>
    <dd>Receives the step ID, decision and trimmed note. The example updates the step locally.</dd>
  </dl>
</ApiReference>

<style>
  .sheet {
    margin: 28px var(--edge) 64px;
    overflow-wrap: anywhere;
  }
  .intro-row,
  .spread {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: clamp(28px, 5vw, 80px);
  }
  h1 {
    font:
      800 clamp(3rem, 5.4vw, 5.5rem)/1.06 Inter,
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
  .scene {
    position: relative;
    height: 220px;
    border-radius: 20px;
    overflow: hidden;
  }
  .toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 32px;
    margin: 32px 0;
    padding: 16px 0;
    border-block: 1px solid var(--line);
    font-size: 0.875rem;
    font-weight: 600;
  }
  label,
  select,
  button,
  .review :global(button) {
    min-height: 44px;
    min-width: 44px;
  }
  label {
    display: flex;
    align-items: center;
    cursor: pointer;
    flex-wrap: wrap;
  }
  select {
    border: 1px solid var(--edge-color);
    border-radius: 10px;
    padding: 6px 12px;
    text-transform: capitalize;
  }
  input {
    width: 20px;
    height: 20px;
    accent-color: var(--pink);
    margin: 0;
  }
  small {
    margin-left: auto;
    font-size: 0.8125rem;
    color: var(--secondary);
  }
  .spread {
    align-items: start;
    margin-bottom: 24px;
  }
  h2,
  h3 {
    font: normal clamp(2rem, 3vw, 3rem)/1.1 var(--serif);
    letter-spacing: -0.04em;
    margin-bottom: 18px;
  }
  table {
    border-collapse: collapse;
    width: 100%;
    font-variant-numeric: tabular-nums;
  }
  caption {
    text-align: left;
    margin-bottom: 10px;
    color: var(--secondary);
    font-size: 0.875rem;
  }
  th,
  td {
    padding: 12px 10px;
    text-align: right;
    border-bottom: 1px solid var(--line);
  }
  th:first-child {
    text-align: left;
  }
  thead {
    font-size: 0.875rem;
  }
  .changed {
    background: var(--panel);
    box-shadow: inset 3px 0 var(--pink);
  }
  .changed td:last-child {
    color: var(--pink);
    font-weight: 700;
  }
  tfoot {
    font-weight: 700;
  }
  blockquote {
    margin: 24px 0 0;
    font: 1.3rem/1.4 var(--serif);
  }
  cite {
    display: block;
    font:
      500 0.875rem/1.5 Inter,
      sans-serif;
    color: var(--secondary);
    margin-top: 8px;
  }
  .review {
    background: var(--panel);
    padding: clamp(16px, 2.25vw, 36px);
    border-radius: 20px;
  }
  .review :global(.bless-approval__box) {
    background: var(--canvas);
    border-radius: 10px;
  }
  .review :global(.bless-approval__buttons) {
    flex-wrap: wrap;
    gap: 12px;
  }
  .review :global(.bless-approval__field) {
    width: 100%;
    min-width: 0;
    border-color: var(--edge-color);
    border-radius: 6px;
  }
  .review :global(.bless-approval__field::placeholder) {
    opacity: 1;
    color: var(--secondary);
  }
  .review :global(.bless-approval__note) {
    min-width: 0;
  }
  .hint {
    margin: 12px 0;
    font-size: 0.875rem;
  }
  .restart {
    display: block;
    margin: 12px 0;
    font-weight: 650;
    text-decoration: underline;
  }
  .inspect {
    border-top: 1px solid var(--line);
    padding-top: 12px;
    width: 100%;
    text-align: left;
  }
  h3 {
    font-size: 2rem;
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
    .intro-row,
    .spread {
      grid-template-columns: minmax(0, 1fr);
    }
    .scene {
      height: clamp(128px, 32vw, 200px);
    }
    small {
      margin-left: 0;
    }
    .toolbar {
      gap: 4px 16px;
      margin: 20px 0;
    }
    th,
    td {
      padding: 10px 6px;
    }
  }
</style>
