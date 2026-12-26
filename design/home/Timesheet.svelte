<script lang="ts">
  import { choice } from "./view";
  import { onMount, tick } from "svelte";
  import BlessApprovalFlow, {
    type BlessApprovalStep,
    type BlessDecision,
  } from "../../packages/svelte/src/components/BlessApprovalFlow.svelte";
  import Submission, { type Receipt } from "./Submission.svelte";
  import ApiReference from "./ApiReference.svelte";
  import {
    provideExpression,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import { labelsId } from "../../packages/core/src/locales/id";
  import BlockSettings from "./BlockSettings.svelte";
  import Coast from "./Coast.svelte";

  let {
    application = $bindable(),
    startWithRina = false,
  }: { application: BlessExpression; startWithRina?: boolean } = $props();
  let language = $state(choice("lang", ["en", "id"] as const, "en"));
  const indonesian = $derived(language === "id");
  const formatHours = (value: number) => value + (indonesian ? " jam" : " h");
  const shifts = [
    { dayId: "Sen 16", day: "Mon 16", before: 7, after: 7 },
    { dayId: "Rab 18", day: "Wed 18", before: 7, after: 7 },
    { dayId: "Jum 20", day: "Fri 20", before: 8, after: 9 },
  ];
  const total = (column: "before" | "after") =>
    shifts.reduce((sum, shift) => sum + shift[column], 0);
  const reason = {
    id: "“Saya menunggu sampai pukul 18.00 untuk menyerahkan kunci kepada tim malam.”",
    en: "“I stayed until 18:00 to hand the keys to the evening team.”",
  };
  const hours = total("after");
  let handoff = $state<Receipt>();
  const submitting = $derived(startWithRina && !handoff);
  const reviewedHours = $derived(handoff?.hours ?? hours);
  const labels = $derived(
    indonesian
      ? {
          ...labelsId.BlessApprovalFlow,
          title: "Keputusan jam kerja",
          approve: "Setujui " + reviewedHours + " jam",
          reject: "Kembalikan ke Rina",
          rejected: "Dikembalikan",
          note: "Catatan untuk Rina (opsional)",
          all: "",
          waiting: (): string => "Koreksi Rina menunggu persetujuanmu.",
          done:
            "Bayu menyetujui " +
            reviewedHours +
            " jam kerja. Tim penggajian masih perlu memprosesnya.",
          stopped:
            "Bayu mengembalikan laporan ke Rina. Rina bisa memperbaikinya dan mengajukan kembali.",
        }
      : {
          title: "Timesheet decision",
          approve: "Approve " + reviewedHours + " h",
          reject: "Return to Rina",
          rejected: "Returned",
          note: "Note for Rina (optional)",
          all: "",
          waiting: (): string => "Rina’s correction is pending your approval.",
          done: "Bayu approved " + reviewedHours + " hours. Payroll still needs to process them.",
          stopped: "Bayu returned the correction to Rina. She can revise and resubmit it.",
        },
  );
  let sectionOverride = $state<BlessExpression>();
  let componentOverride = $state<BlessExpression>();
  let motion = $state(choice("cue", ["off", "on"], "on") === "on");
  let structure = $state(choice("structure", ["1", "0"], "0") === "1");
  let decision = $state<BlessDecision>("pending");
  let note = $state("");
  let open = $state(false);
  let title: HTMLHeadingElement;
  let review: HTMLElement;
  const decisionId = $props.id();
  const steps = $derived<BlessApprovalStep[]>([
    {
      id: "week",
      title: indonesian ? "Tinjauan jam kerja" : "Shift review",
      approvers: [{ name: "Bayu", decision, note }],
    },
  ]);
  provideExpression(() => ({
    expression: sectionOverride,
    expressionMotion: motion && !structure,
  }));
  onMount(() => {
    document.title = "Rina’s timesheet · Blessing UI";
    title.focus({ preventScroll: true });
    return () => {
      document.title = "Blessing UI · Homepage studies";
    };
  });

  async function decide(stepId: string, result: "approved" | "rejected", message: string) {
    if (stepId !== "week" || decision !== "pending") return;
    note = message;
    decision = result;
    await tick();
    // The decision controls disappear. Keep the outcome available on the new focus target.
    const summary = review.querySelector<HTMLElement>('[role="status"]');
    if (summary) summary.id = decisionId;
    review.querySelector<HTMLButtonElement>(".restart")?.focus();
  }
  async function reviewAsBayu(receipt: Receipt) {
    handoff = receipt;
    componentOverride = undefined;
    await tick();
    resume();
  }
  async function reset() {
    if (startWithRina) {
      handoff = undefined;
      componentOverride = undefined;
    }
    note = "";
    decision = "pending";
    await tick();
    resume();
  }
  function resume() {
    review.querySelector<HTMLElement>("textarea, .restart, .submission select")?.focus();
  }
</script>

<main class:structure class="sheet">
  <header class="intro-row" lang={language}>
    <div>
      <div class="eyebrow">
        <i></i>{indonesian ? "Laporan jam kerja" : "Timesheet"}
      </div>
      <h1 tabindex="-1" bind:this={title}>
        {#if indonesian}Satu jam <em>tambahan.</em>{:else}One extra <em>hour.</em>{/if}
      </h1>
      <p>
        {#if submitting}
          {indonesian
            ? "Kamu Rina. Jumat lalu kamu bekerja 9 jam. Simpan koreksinya dan minta persetujuan Bayu."
            : "You’re Rina. Friday’s handover took an extra hour. Save the correction and ask Bayu to approve it."}
        {:else if indonesian}Jumat lalu, Rina pulang terlambat karena serah terima. Sebagai Bayu,
          kepala regunya, periksa koreksi jam kerja Rina.{:else}Rina stayed late for Friday’s
          handover. You’re Bayu, her shift lead. Check the hours before deciding.{/if}
      </p>
    </div>
    <div class="scene"><Coast /></div>
  </header>

  <BlockSettings
    bind:language
    bind:application
    bind:sectionOverride
    bind:componentOverride
    component={submitting ? "Button" : "ApprovalFlow"}
    bind:motion
    bind:structure
    notice="This simulation leaves payroll unchanged."
  >
    <section>
      <h2>{indonesian ? "Pekan kerja Rina" : "Rina’s week"}</h2>
      <table>
        <caption>{indonesian ? "Jam kerja, 16–22 Mei" : "Hours worked, 16–22 May"}</caption>
        <thead>
          <tr>
            <th scope="col">{indonesian ? "Hari" : "Shift"}</th><th scope="col">
              {indonesian ? "Awal" : "Original"}
            </th><th scope="col">{indonesian ? "Revisi" : "Revised"}</th>
          </tr>
        </thead>
        <tbody>
          {#each shifts as shift}
            <tr class:changed={shift.before !== shift.after}>
              <th scope="row">{indonesian ? shift.dayId : shift.day}</th><td>
                {formatHours(shift.before)}
              </td><td>
                {formatHours(shift.after)}
              </td>
            </tr>
          {/each}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th><td>{formatHours(total("before"))}</td><td>
              {formatHours(hours)}
            </td>
          </tr>
        </tfoot>
      </table>
      <blockquote>
        {(handoff?.reason ?? reason)[language]}<cite>
          {indonesian ? "Rina tentang serah terima hari Jumat" : "Rina on Friday’s handover"}
        </cite>
      </blockquote>
    </section>
    <section class="review" bind:this={review}>
      {#if submitting}
        <Submission
          {reason}
          {indonesian}
          {hours}
          expression={componentOverride}
          onreview={reviewAsBayu}
        />
      {:else}
        {#if handoff}<p class="receipt">
            {indonesian
              ? `Bayu · ${handoff.saves} koreksi · Percobaan kirim`
              : `Bayu · ${handoff.saves} correction · Submission attempts`}
            {handoff.attempts}
          </p>{/if}
        <h2>{indonesian ? "Keputusanmu" : "Your decision"}</h2>
        <BlessApprovalFlow
          embedded
          expression={componentOverride}
          {steps}
          me="Bayu"
          {labels}
          ondecide={decide}
        />
        {#if decision === "pending"}
          <p class="hint">
            {indonesian
              ? "Rina akan melihat keputusanmu dan catatan yang kamu sertakan."
              : "Rina will see your decision and any note you include."}
          </p>
        {:else}
          <button class="restart" aria-describedby={decisionId} onclick={reset}>
            {startWithRina
              ? indonesian
                ? "Mulai lagi sebagai Rina"
                : "Start again as Rina"
              : indonesian
                ? "Tinjau lagi"
                : "Review again"}
          </button>
        {/if}
        <button class="inspect" lang="en" aria-haspopup="dialog" onclick={() => (open = true)}>
          <span aria-hidden="true">&lt;/&gt;</span> Inspect ApprovalFlow
        </button>
      {/if}
    </section>
  </BlockSettings>
  {#if !startWithRina}<a class="guide-link" href="#correction">Start with Rina’s submission →</a><br
    />{/if}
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
      >&lt;BlessApprovalFlow{componentOverride ? `\n  expression="${componentOverride}"` : ""}
  embedded
  &#123;steps&#125;
  me="Bayu"
  &#123;labels&#125;
  ondecide=&#123;decide&#125;
/&gt;</code
    ></pre>
  <dl>
    <dt>steps</dt>
    <dd>
      One review step. Bayu’s decision is <code>{decision}</code>. Returning the correction sets
      <code>rejected</code>.
    </dd>
    <dt>embedded</dt>
    <dd>The block frames Bayu’s decision. Multiple steps or reviewers keep the full list.</dd>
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
  .intro-row {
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
  button,
  .review :global(button) {
    min-height: 44px;
    min-width: 44px;
  }

  h2,
  h3 {
    font: normal clamp(2rem, 3vw, 3rem)/1.1 var(--serif);
    letter-spacing: -0.04em;
    margin-bottom: 20px;
  }
  table {
    border-collapse: collapse;
    width: 100%;
    font-variant-numeric: tabular-nums;
  }
  caption {
    text-align: left;
    margin-bottom: 12px;
    color: var(--secondary);
    font-size: 0.875rem;
  }
  th,
  td {
    padding: 12px 8px;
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
    font-weight: 600;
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
    --inset: 24px;
    container-type: inline-size;
    padding: var(--inset);
    border-radius: calc(var(--inset) + 8px);
  }
  .review :global(.bless-approval__buttons) {
    gap: 12px;
  }
  @container (width < 320px) {
    .review :global(.bless-approval__buttons button) {
      width: 100%;
    }
  }
  .review :global(.bless-approval__field) {
    width: 100%;
    min-width: 0;
    min-height: 80px;
    border-color: var(--edge-color);
    border-radius: 8px;
    background: var(--canvas);
    padding: 12px;
  }
  .review :global(.bless-approval__note) {
    min-width: 0;
  }
  .receipt {
    margin-bottom: 16px;
    font-weight: 600;
    font-size: 0.875rem;
    color: var(--pink);
  }
  .hint {
    margin: 12px 0 20px;
    color: var(--secondary);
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
  :global([data-width="260px"]) .review {
    --inset: 16px;
  }
  :global([data-width="260px"]) h2 {
    font-size: 2rem;
  }
  :global([data-width="260px"]) :is(td, th) {
    padding: 12px 4px;
  }

  @media (max-width: 480px) {
    /* Keep the language control in place when the translation needs a third line. */
    .intro-row p {
      min-block-size: 3lh;
    }
    h1 {
      font-size: clamp(2rem, 10vw, 3rem);
    }
  }
  @media (max-width: 850px) {
    .intro-row {
      grid-template-columns: minmax(0, 1fr);
    }
    .scene {
      height: clamp(128px, 32vw, 200px);
    }
    th,
    td {
      padding: 12px 8px;
    }
  }
</style>
