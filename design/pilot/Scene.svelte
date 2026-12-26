<script lang="ts">
  import { onDestroy } from "svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import { provideExpression } from "./context.ts";
  import type { Expression } from "./expression.ts";
  import { copy, type Stage } from "./copy.ts";
  import Reply from "./Reply.svelte";
  import Skyline from "./Skyline.svelte";
  let {
    payroll,
    section,
    component,
    override,
    art,
    indonesian: id,
  }: {
    payroll: boolean;
    section?: Expression;
    component?: Expression;
    override?: boolean;
    art: boolean;
    indonesian: boolean;
  } = $props();
  provideExpression(() => ({ expression: section }));
  const text = $derived(copy(payroll, id));
  let stage = $state<Stage>("review");
  let fault = $state("delivery");
  let declined = $state(false);
  let edits = $state(0);
  let attempts = $state(0);
  let timer: ReturnType<typeof setTimeout>;
  const pending = $derived(stage === "saving" || stage === "sending");
  const terminal = $derived(stage === "received" || stage === "deferred");
  const context = $derived(
    declined
      ? id
        ? "Ditolak. Draf tetap sama."
        : "Declined. Draft unchanged."
      : edits
        ? text.saved
        : "",
  );
  const firstSend = $derived(stage === "sending" && attempts === 1);
  const status = $derived(
    {
      ...text,
      saving: text.initial,
      sending: firstSend ? context : (text.awaiting ?? text.initial),
      unknown: id ? "Status pengiriman belum diketahui." : "Delivery unknown.",
      saveError: id ? "Gagal menyimpan. Belum ada yang dikirim." : "Save failed. Nothing was sent.",
      deferred: id ? "Ditunda. Belum ada yang dikirim." : "Deferred. Nothing was sent.",
    }[stage],
  );
  const action = $derived(
    {
      review: text.apply,
      saving: id ? "Menyimpan…" : "Saving…",
      sending: text.sending,
      failed: text.retry,
      saveError: id ? "Coba simpan lagi" : "Retry save",
      unknown: id ? "Lihat status" : "Check delivery",
      received: id ? "Mulai lagi" : "Start again",
      deferred: id ? "Lanjutkan" : "Resume",
    }[stage],
  );
  onDestroy(() => clearTimeout(timer));

  function act() {
    if (pending) return;
    if (terminal) return reset();
    if (stage === "failed") return send();
    if (stage === "unknown") {
      stage = "received";
      return;
    }
    const fail = stage === "review" && fault === "save";
    stage = "saving";
    timer = setTimeout(() => {
      if (fail) {
        stage = "saveError";
        return;
      }
      edits++;
      send();
    }, 360);
  }

  function send() {
    attempts++;
    stage = "sending";
    timer = setTimeout(() => {
      if (attempts === 1 && fault === "delivery") stage = "failed";
      else if (attempts === 1 && fault === "receipt") stage = "unknown";
      else stage = "received";
    }, 720);
  }

  function reset() {
    clearTimeout(timer);
    edits = attempts = 0;
    declined = false;
    stage = "review";
  }
</script>

<BlessCard as="article" lang={id ? "id" : "en"} data-stage={stage}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline {payroll} />{/if}
      <div>
        <p class="kicker">{text.chapter}</p>
        <h2>{text.title}</h2>
      </div>
    </div>
  {/snippet}
  <div class="body">
    <div class="question">
      <strong>{text.source}</strong>
      <p>{text.prompt}</p>
    </div>
    {#if payroll}
      <div class="compare hours">
        <table aria-label={id ? "Jam kerja" : "Hours worked"}>
          <thead>
            <tr>
              <th scope="col">{id ? "Tanggal" : "Date"}</th><th scope="col">
                {id ? "Awal" : "Original"}
              </th><th scope="col">
                {edits ? (id ? "Tersimpan" : "Saved") : id ? "Usulan" : "Proposed"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{id ? "16 Juni" : "June 16"}</th>
              <td>{text.before}</td>
              <td><mark>{text.after}</mark></td>
            </tr>
          </tbody>
        </table>
      </div>
    {:else}
      {@const words = text.after.split(" ")}
      <div class="compare">
        <div>
          <small>{id ? "Awal" : "Original"}</small>
          <p>{text.before}</p>
        </div>
        <div>
          <small>{edits ? (id ? "Tersimpan" : "Saved") : id ? "Usulan" : "Proposed"}</small>
          <p>
            <span class="insertion">{words[0]} <mark>{words[1]}</mark></span>
            {words.slice(2).join(" ")}
          </p>
        </div>
      </div>
    {/if}
    <Reply
      expression={component}
      expressionMotion={override}
      {status}
      {stage}
      {action}
      {act}
      {pending}
      {id}
      context={firstSend ? "" : context}
      reference={firstSend
        ? (text.awaiting ?? text.initial)
        : !payroll && stage !== "received" && !pending
          ? text.initial
          : ""}
      decline={payroll
        ? undefined
        : () => {
            declined = true;
            send();
          }}
      defer={() => (stage = "deferred")}
    />
  </div>
</BlessCard>
<div class="simulation">
  <label>
    Simulation<select
      data-local-state
      aria-label="Simulation of first interruption"
      disabled={stage !== "review"}
      bind:value={fault}
    >
      <option value="delivery">Delivery fails</option><option value="receipt">Receipt lost</option>
      <option value="save">Save fails</option><option value="none">No interruption</option>
    </select>
  </label>
  <span data-counts>
    <span>{edits} {edits === 1 ? "save" : "saves"}</span>
    <span>{attempts} {attempts === 1 ? "attempt" : "attempts"}</span>
  </span>
  <button onclick={reset}>Reset</button>
</div>
