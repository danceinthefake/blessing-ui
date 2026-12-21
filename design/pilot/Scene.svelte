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
  const status = $derived(
    {
      ...text,
      saving: id ? "Menyimpan…" : "Saving…",
      unknown: id
        ? "Status pengiriman belum diketahui."
        : "Delivery unknown. Look up the original request.",
      saveError: id ? "Gagal menyimpan. Belum ada yang dikirim." : "Save failed. Nothing was sent.",
      deferred: id ? "Ditunda. Belum ada yang dikirim." : "Deferred. Nothing was sent.",
    }[stage],
  );
  const action = $derived(
    {
      review: text.apply,
      saving: status,
      sending: status,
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
        <table>
          <caption>{id ? "Jam kerja · Juni" : "Hours worked · June"}</caption>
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
            {#each [15, 16, 17] as day}
              <tr class:change={day === 16}>
                <th scope="row">{day}</th><td>{text.before}</td><td>
                  {#if day === 16}<mark>{text.after}</mark>{:else}{text.before}{/if}
                </td>
              </tr>
            {/each}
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
            {words[0]} <mark>{words[1]}</mark>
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
      context={declined
        ? id
          ? "Ditolak. Draf tetap sama."
          : "Declined. Draft unchanged."
        : edits
          ? text.saved
          : ""}
      reference={stage === "received" && !payroll ? "" : text.initial}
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
      aria-label="Simulation of first interruption"
      disabled={stage !== "review"}
      bind:value={fault}
    >
      <option value="delivery">Delivery fails</option><option value="receipt">Receipt lost</option>
      <option value="save">Save fails</option><option value="none">No interruption</option>
    </select>
  </label>
  <span data-counts>
    {edits}
    {edits === 1 ? "save" : "saves"} · {attempts}
    {attempts === 1 ? "attempt" : "attempts"}
  </span>
  <button onclick={reset}>Reset</button>
</div>
