<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { tick } from "svelte";

  import {
    BlessAlert,
    BlessAppointmentCard,
    BlessButton,
    BlessCalendar,
    BlessField,
    BlessForm,
    BlessInput,
    BlessRadio,
    BlessRadioGroup,
    BlessSlotPicker,
    BlessSteps,
    BlessText,
    BlessTextarea,
  } from "blessing-ui";
  import { mockBookingApi } from "./api";
  import { steps, useBooking } from "./useBooking.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const today = "2026-11-22";
  const booking = useBooking(mockBookingApi, today);
  const money = new Intl.NumberFormat("en-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });
  const day = $derived(
    booking.date
      ? new Intl.DateTimeFormat("en-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        }).format(new Date(`${booking.date}T00:00:00Z`))
      : "",
  );

  let name = $state("");
  let email = $state("");
  let note = $state("");
  const onSubmit = () => booking.book({ name: name, email: email, note: note });
  // a new step or the confirmation replaces the panel: focus follows it
  let panel = $state<HTMLElement>();
  let watching = false;
  $effect(() => {
    void booking.step;
    void booking.bookingId;
    if (!watching) return void (watching = true);
    tick().then(() => panel?.focus());
  });
</script>

<div class="booking">
  {#if booking.bookingId}
    <section bind:this={panel} tabindex="-1" class="booking__done" aria-labelledby="booking-done">
      <BlessText id="booking-done" as="h1" size="lg" weight="light">You are booked</BlessText>
      <BlessText as="p">Booking {booking.bookingId}. We sent the details to {email}.</BlessText>
      <BlessAppointmentCard
        title={booking.chosen!.name}
        date={booking.date!}
        time={`${booking.time}–${booking.end}`}
        person={{ name: booking.chosen!.person, role: "Stylist" }}
        place="Studio Rambut, Jl. Braga 12, Bandung"
        status="confirmed"
        locale="en-ID"
        onreschedule={booking.restart}
        oncancel={booking.restart}
      />
    </section>
  {:else}
    <BlessText as="h1" size="lg" weight="light">Book a visit</BlessText><BlessSteps
      bind:value={booking.step}
      {steps}
      clickable
      label="Booking steps"
    />{#if booking.step === 0}
      <section bind:this={panel} tabindex="-1" class="booking__time" aria-label="Time">
        <BlessRadioGroup bind:value={booking.service} label="Service">
          {#each booking.services as s (s.id)}
            <BlessRadio
              value={s.id}
              description={`${s.minutes} min · ${money.format(s.price)} · with ${s.person}`}
            >
              {s.name}
            </BlessRadio>
          {/each}
        </BlessRadioGroup>
        <div class="booking__when">
          <div>
            <BlessText as="h2" size="sm" weight="bold">Day</BlessText>
            <BlessCalendar
              bind:value={booking.date}
              min={today}
              disabledDates={booking.isClosed}
              weekStart={1}
              locale="en-ID"
            />
            <BlessText as="p" size="xs" muted>Closed on Sundays.</BlessText>
          </div>
          <div aria-live="polite">
            <BlessText as="h2" size="sm" weight="bold">Time</BlessText>
            {#if !booking.date}
              <BlessText as="p" size="sm" muted>Pick a day to see the free times.</BlessText>
            {:else if booking.loading}
              <BlessText as="p" size="sm" muted>Loading the free times…</BlessText>
            {:else}
              <BlessSlotPicker bind:value={booking.time} slots={booking.slots} locale="en-ID" />
            {/if}
          </div>
        </div>
        {#if booking.problem}
          <BlessAlert color="danger" class="booking__problem">{booking.problem}</BlessAlert>
        {/if}
        <div class="booking__actions">
          <BlessButton onclick={booking.next}>Continue</BlessButton>
        </div>
      </section>
    {:else}
      <section bind:this={panel} tabindex="-1" aria-label="Details">
        <BlessText as="p" class="booking__summary">
          {booking.chosen?.name} with {booking.chosen?.person}, {day}, {booking.time}–{booking.end}
        </BlessText>
        <BlessForm class="booking__form" onsubmit={onSubmit}>
          <BlessField label="Name" required>
            <BlessInput bind:value={name} name="name" required autocomplete="name" />
          </BlessField>
          <BlessField label="Email" required description="We send the booking here.">
            <BlessInput
              bind:value={email}
              name="email"
              type="email"
              required
              autocomplete="email"
            />
          </BlessField>
          <BlessField label="Note for the stylist">
            <BlessTextarea bind:value={note} name="note" rows={3} maxlength={300} counter />
          </BlessField>
          <div class="booking__actions">
            <BlessButton
              variant="outline"
              onclick={() => {
                booking.step = 0;
              }}
            >
              Back
            </BlessButton>
            <BlessButton type="submit" loading={booking.sending}>Book</BlessButton>
          </div>
        </BlessForm>
      </section>
    {/if}
  {/if}
</div>

<style>
  .booking {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 56rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .booking section {
    display: grid;
    gap: var(--bless-space-6);
  }
  .booking section:focus {
    outline: none;
  }
  .booking__when {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--bless-space-8);
  }
  .booking__when > div {
    display: grid;
    gap: var(--bless-space-3);
    align-content: start;
  }
  :global(.booking__summary) {
    padding: var(--bless-space-3) var(--bless-space-4);
    border-inline-start: 2px solid var(--bless-color-text);
    background: var(--bless-color-surface);
  }
  :global(.booking__form) {
    display: grid;
    gap: var(--bless-space-4);
    max-width: 32rem;
  }
  .booking__actions {
    display: flex;
    gap: var(--bless-space-2);
  }
  .booking__done {
    justify-items: start;
    max-width: 32rem;
  }
  @media (max-width: 760px) {
    .booking {
      padding-inline: var(--bless-space-4);
    }
    .booking__when {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
