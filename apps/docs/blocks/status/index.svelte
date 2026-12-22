<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessButton,
    BlessCheckbox,
    BlessField,
    BlessFieldset,
    BlessIncidentTimeline,
    BlessInput,
    BlessModal,
    BlessSystemStatus,
    BlessText,
    BlessUptimeBar,
    useToast,
    type BlessIncidentUpdate,
  } from "blessing-ui";
  import { mockStatusApi } from "./api";
  import type { Update } from "./domain";
  import { useStatus } from "./useStatus.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const DAYS = 30;
  const ZONE = "WIB";
  const status = useStatus(mockStatusApi, DAYS, 7 * 60);
  const toastApi = useToast();

  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", ...o });
  const clock = (t: number) => fmt({ hour: "2-digit", minute: "2-digit" }).format(t);
  const stamp = (iso: string) =>
    `${fmt({ day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(Date.parse(iso))} ${ZONE}`;
  const span = (a: string, b: string) =>
    `${fmt({ weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(Date.parse(a))} to ${clock(Date.parse(b))} ${ZONE}`;
  const utcDay = (o: Intl.DateTimeFormatOptions) => (d: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(
      Date.parse(`${d}T00:00:00Z`),
    );
  const shortDay = utcDay({ day: "numeric", month: "short" });
  const longDay = utcDay({ dateStyle: "full" });
  const percent = (r: number) =>
    new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2 }).format(r);
  const asUpdate = (u: Update): BlessIncidentUpdate => ({
    status: u.status,
    time: stamp(u.at),
    text: u.text,
  });

  let subscribing = $state(false);
  let saving = $state(false);
  let email = $state("");
  let picked = $state<string[]>([]);
  let problem = $state("");
  function startSubscribe() {
    problem = "";
    picked = status.data?.parts.map((p) => p.id) ?? [];
    subscribing = true;
  }
  async function onSubscribe() {
    saving = true;
    problem = await status.subscribe(email, picked);
    saving = false;
    if (problem) return;
    subscribing = false;
    toastApi.toast({
      title: `We will email ${email.trim()} when a state changes`,
      color: "success",
    });
  }
</script>

<div class="st">
  <header class="st__head">
    <BlessText as="h1" size="lg" weight="light">Toko Senja status</BlessText>
    <div class="st__actions">
      <BlessButton variant="outline" loading={status.busy} onclick={status.refresh}>
        Refresh
      </BlessButton>
      <BlessButton onclick={startSubscribe}>Get updates</BlessButton>
    </div>
  </header>
  {#if !status.data}
    <BlessText as="p" muted>Loading…</BlessText>
  {:else}
    <BlessSystemStatus
      parts={status.parts}
      updated={`at ${clock(status.now)} ${ZONE}`}
    />{#each status.coming as m (m.id)}
      <BlessAlert color="info" title={`Planned: ${m.title}`}>
        {span(m.start, m.end)}, for {m.parts.map(status.nameOf).join(" and ")}. {m.text}
      </BlessAlert>
    {/each}
    {#if status.open.length}
      <section class="st__section" aria-labelledby="st-now">
        <BlessText id="st-now" as="h2" size="md" weight="bold">Now</BlessText>
        {#each status.open as i (i.id)}
          <BlessIncidentTimeline
            title={i.title}
            impact={i.impact}
            affected={i.parts.map(status.nameOf)}
            updates={i.updates.map(asUpdate)}
          />
        {/each}
      </section>
    {/if}
    <section class="st__section" aria-labelledby="st-uptime">
      <BlessText id="st-uptime" as="h2" size="md" weight="bold">Uptime, last {DAYS} days</BlessText>
      <ul role="list" class="st__parts">
        {#each status.parts as p (p.id)}
          <li class="st__part">
            <div class="st__part-head">
              <BlessText as="span" size="sm" weight="bold">{p.name}</BlessText>
              <BlessText as="span" size="sm" muted>{percent(p.uptime)}</BlessText>
            </div>
            <BlessUptimeBar
              items={p.days.map((d) => ({ status: d.status, label: shortDay(d.date) }))}
              locale="en-GB"
              labels={{ summary: (pc, n) => `${p.name}: ${pc} uptime over ${n} days` }}
            />
          </li>
        {/each}
      </ul>
    </section>
    <section class="st__section" aria-labelledby="st-past">
      <BlessText id="st-past" as="h2" size="md" weight="bold">Past incidents</BlessText>
      {#if !status.past.length}
        <BlessText as="p" muted>No incidents in the last {DAYS} days.</BlessText>
      {/if}
      {#each status.past as d (d.date)}
        <div class="st__day">
          <BlessText as="h3" size="sm" weight="bold" muted>{longDay(d.date)}</BlessText>
          {#each d.incidents as i (i.id)}
            <BlessIncidentTimeline
              title={i.title}
              impact={i.impact}
              affected={i.parts.map(status.nameOf)}
              updates={i.updates.map(asUpdate)}
            />
          {/each}
        </div>
      {/each}
    </section>
  {/if}
  <BlessModal bind:open={subscribing} title="Get updates by email" size="sm">
    <form
      class="st__form"
      novalidate
      onsubmit={(e) => {
        e.preventDefault();
        onSubscribe();
      }}
    >
      <BlessField label="Email" error={problem}>
        <BlessInput bind:value={email} type="email" autocomplete="email" />
      </BlessField>
      <BlessFieldset legend="Send an email when these change">
        <div class="st__checks">
          {#each status.data?.parts ?? [] as p (p.id)}
            <BlessCheckbox bind:checked={picked} value={p.id}>{p.name}</BlessCheckbox>
          {/each}
        </div>
      </BlessFieldset>
      <div><BlessButton type="submit" loading={saving}>Subscribe</BlessButton></div>
    </form>
  </BlessModal>
</div>

<style>
  .st {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 48rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .st__head {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--bless-space-4);
  }
  .st__actions {
    display: flex;
    gap: var(--bless-space-2);
  }
  .st__section,
  .st__day,
  .st__form {
    display: grid;
    gap: var(--bless-space-3);
  }
  .st__parts {
    display: grid;
    gap: var(--bless-space-6);
    margin: 0;
    padding: 0;
  }
  .st__part {
    display: grid;
    gap: var(--bless-space-2);
  }
  .st__part-head {
    display: flex;
    justify-content: space-between;
    gap: var(--bless-space-3);
  }
  .st__checks {
    display: grid;
    gap: var(--bless-space-2);
  }
  @media (max-width: 760px) {
    .st {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
