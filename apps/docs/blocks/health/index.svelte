<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount } from "svelte";

  import {
    BlessAppointmentCard,
    BlessButton,
    BlessHabitTracker,
    BlessMedicationSchedule,
    BlessSheet,
    BlessSleepChart,
    BlessSlotPicker,
    BlessText,
    BlessVitalsPanel,
    useToast,
  } from "blessing-ui";
  import { mockHealthApi } from "./api";
  import { span, type BlessSlot, type Day } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let day = $state<Day>();
  onMount(async () => (day = await mockHealthApi.today()));

  let picking = $state(false);
  let slots = $state<BlessSlot[]>([]);
  let pick = $state<string | null>(null);
  async function reschedule() {
    if (!day?.visit) return;
    slots = await mockHealthApi.slots(day.visit.date);
    pick = day.visit.start;
    picking = true;
  }
  const toastApi = useToast();
  async function save() {
    const v = day?.visit;
    if (!v || !pick) return;
    v.start = pick;
    picking = false;
    await mockHealthApi.reschedule(v.start);
    toastApi.toast({
      title: "Visit moved",
      description: span(v.start, v.minutes),
      color: "success",
    });
  }
  function cancel() {
    if (!day) return;
    const visit = day.visit;
    day.visit = null;
    toastApi.toast({
      title: "Visit canceled",
      action: { label: "Undo", onClick: () => day && (day.visit = visit) },
    });
  }
</script>

{#if day}
  <div class="health">
    <header class="health__head">
      <BlessText as="h2" size="lg" weight="bold">Today</BlessText>
      <BlessText as="p" size="sm" muted>Thursday, 19 November</BlessText>
    </header>
    <BlessVitalsPanel vitals={day.vitals} class="health__wide" />
    <section aria-labelledby="health-meds">
      <BlessText id="health-meds" as="h3" size="sm" weight="bold">Medicines</BlessText>
      <BlessMedicationSchedule bind:taken={day.taken} doses={day.doses} now="10:05" />
    </section>
    <section aria-labelledby="health-sleep">
      <BlessText id="health-sleep" as="h3" size="sm" weight="bold">Last night</BlessText>
      <BlessSleepChart spans={day.sleep} />
    </section>
    <section aria-labelledby="health-habits" class="health__wide">
      <BlessText id="health-habits" as="h3" size="sm" weight="bold">This week</BlessText>
      <BlessHabitTracker bind:done={day.done} habits={day.habits} end="2026-11-19" />
    </section>
    <section aria-labelledby="health-visit" class="health__wide">
      <BlessText id="health-visit" as="h3" size="sm" weight="bold">Next visit</BlessText>
      {#if day.visit}
        <BlessAppointmentCard
          title={day.visit.title}
          date={day.visit.date}
          time={span(day.visit.start, day.visit.minutes)}
          person={day.visit.doctor}
          place={day.visit.place}
          onreschedule={reschedule}
          oncancel={cancel}
        />
      {:else}
        <BlessText as="p" size="sm" muted>No visit booked.</BlessText>
      {/if}
    </section>
    <BlessSheet bind:open={picking} side="right" title="Pick a new time">
      <div class="health__pick">
        <BlessText as="p" size="sm">Free times on Tuesday, 24 November.</BlessText>
        <BlessSlotPicker bind:value={pick} {slots} locale="en" />
        <BlessButton disabled={!pick || pick === day.visit?.start} onclick={save}>
          Move the visit
        </BlessButton>
      </div>
    </BlessSheet>
  </div>
{/if}

<style>
  .health {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    align-items: start;
  }
  /* a grid item is as wide as its content by default; the charts measure the column instead */
  .health > * {
    min-width: 0;
  }
  .health__head,
  :global(.health__wide) {
    grid-column: 1 / -1;
  }
  .health :global(h2.bless-text),
  .health :global(h3.bless-text),
  .health__head :global(p) {
    margin: 0 0 var(--bless-space-2);
  }
  .health__pick {
    display: grid;
    gap: var(--bless-space-4);
    justify-items: start;
  }
  @media (max-width: 760px) {
    .health {
      grid-template-columns: minmax(0, 1fr);
      padding: var(--bless-space-4);
    }
  }
</style>
