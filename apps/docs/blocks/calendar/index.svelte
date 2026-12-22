<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessButton,
    BlessDateTimePicker,
    BlessDescriptions,
    BlessEventCalendar,
    BlessField,
    BlessInput,
    BlessModal,
    BlessRecurrencePicker,
    BlessRsvp,
    BlessSelect,
    BlessSheet,
    BlessSwitch,
    BlessText,
    BlessTimezonePicker,
    useToast,
    type BlessCalendarEvent,
    type BlessRecurrence,
  } from "blessing-ui";
  import { mockCalendarApi } from "./api";
  import { describe, hhmm, type CalEvent } from "./domain";
  import { useCalendar } from "./useCalendar.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const today = "2026-11-22";
  const calendar = useCalendar(mockCalendarApi, today, "Asia/Jakarta");
  const toastApi = useToast();
  const zones = ["Asia/Jakarta", "Asia/Tokyo", "Europe/Amsterdam", "America/New_York", "UTC"];
  const zoneName = $derived(calendar.viewZone.split("/").pop()!.replace("_", " "));

  const cells = $derived(
    calendar.shown.map((o) => ({
      id: o.id,
      title: o.event.title,
      date: o.date,
      start: o.start,
      end: o.end,
      color: o.event.color,
    })),
  );
  const longDay = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeZone: "UTC" }).format(
      new Date(`${iso}T00:00:00Z`),
    );
  const details = $derived.by(() => {
    const o = calendar.open!;
    const e = o.event;
    const own =
      e.start !== undefined && e.zone !== calendar.viewZone
        ? ` (${hhmm(e.start)} in ${e.zone.split("/").pop()!.replace("_", " ")})`
        : "";
    return [
      { label: "When", value: longDay(o.date) },
      {
        label: "Time",
        value: o.start === undefined ? "All day" : `${hhmm(o.start)} to ${hhmm(o.end!)}${own}`,
      },
      ...(e.repeat ? [{ label: "Repeats", value: describe(e.repeat) }] : []),
      ...(e.place ? [{ label: "Where", value: e.place }] : []),
    ];
  });

  // a new event
  const lengths = [
    { value: "30", label: "30 minutes" },
    { value: "60", label: "1 hour" },
    { value: "90", label: "1 hour 30 minutes" },
  ];
  let making = $state(false);
  let busy = $state(false);
  let problem = $state("");
  let draft = $state({
    title: "",
    at: "",
    minutes: "60",
    repeats: false,
    rule: { freq: "weekly", interval: 1, days: [0], end: { type: "never" } } as BlessRecurrence,
  });
  function startNew() {
    Object.assign(draft, { title: "", at: `${today}T12:00`, minutes: "60", repeats: false });
    problem = "";
    making = true;
  }
  const toEvent = (): Omit<CalEvent, "id"> => ({
    title: draft.title.trim(),
    date: draft.at.slice(0, 10),
    start: Number(draft.at.slice(11, 13)) * 60 + Number(draft.at.slice(14, 16)),
    minutes: Number(draft.minutes),
    zone: calendar.viewZone,
    repeat: draft.repeats ? draft.rule : undefined,
  });
  const overlap = $derived(making && draft.at ? calendar.overlaps(toEvent()) : []);
  async function onSave() {
    problem = draft.title.trim() ? "" : "Give the event a title.";
    if (problem) return;
    busy = true;
    const e = await calendar.create(toEvent());
    busy = false;
    making = false;
    toastApi.toast({ title: `${e.title} is on ${longDay(e.date)}`, color: "success" });
  }
</script>

<div class="cal">
  <header class="cal__head">
    <BlessText as="h1" size="lg" weight="light">Calendar</BlessText>
    <div class="cal__tools">
      <BlessField label="Show times in" class="cal__zone">
        <BlessTimezonePicker bind:value={calendar.viewZone} {zones} />
      </BlessField>
      <BlessButton onclick={startNew}>New event</BlessButton>
    </div>
  </header>
  <BlessEventCalendar
    bind:date={calendar.anchor}
    events={cells}
    locale="en-GB"
    label="Events"
    onselect={(e) => (calendar.openId = e.id)}
  />
  <BlessSheet
    open={!!calendar.open}
    onclose={() => (calendar.openId = "")}
    title={calendar.open?.event.title ?? ""}
    size="26rem"
  >
    {#if calendar.open}
      <div class="cal__sheet">
        <BlessDescriptions items={details} />
        {#if calendar.open.event.going}
          <BlessRsvp
            answer={calendar.open.event.answer}
            onchange={(answer) => calendar.open && calendar.answer(calendar.open.event.id, answer)}
            going={calendar.open.event.going}
            counts={{ yes: calendar.open.event.going.length }}
          />
        {/if}
      </div>
    {/if}
  </BlessSheet>
  <BlessModal bind:open={making} title="New event" size="sm">
    <form
      class="cal__form"
      onsubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
    >
      <BlessField label="Title" error={problem}>
        <BlessInput bind:value={draft.title} placeholder="For example: Lunch with Sari" />
      </BlessField>
      <BlessField label="Starts">
        <BlessDateTimePicker bind:value={draft.at} locale="en-GB" />
      </BlessField>
      <BlessField label="Length">
        <BlessSelect bind:value={draft.minutes} options={lengths} />
      </BlessField>
      <BlessSwitch bind:checked={draft.repeats}>Repeats</BlessSwitch>
      {#if draft.repeats}
        <BlessRecurrencePicker bind:value={draft.rule} locale="en-GB" />
      {/if}
      {#if overlap.length}
        <BlessAlert color="warning" title="This overlaps">
          {overlap.map((o) => `${o.event.title} at ${hhmm(o.start!)}`).join(", ")}. You can still
          save it.
        </BlessAlert>
      {/if}
      <BlessText as="p" size="sm" muted>Times are in {zoneName}.</BlessText>
      <div><BlessButton type="submit" loading={busy}>Save</BlessButton></div>
    </form>
  </BlessModal>
</div>

<style>
  .cal {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .cal__head,
  .cal__tools {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--bless-space-4);
  }
  :global(.cal__zone) {
    min-width: 14rem;
  }
  .cal__sheet,
  .cal__form {
    display: grid;
    gap: var(--bless-space-4);
  }
  @media (max-width: 760px) {
    .cal {
      padding-inline: var(--bless-space-4);
    }
    .cal__tools,
    :global(.cal__zone) {
      flex: 1 1 100%;
    }
  }
</style>
