<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessButton,
    BlessCountdownBanner,
    BlessDescriptions,
    BlessField,
    BlessSeatPicker,
    BlessSelect,
    BlessText,
    BlessTicket,
  } from "blessing-ui";
  import { mockTicketsApi } from "./api";
  import { useTickets } from "./useTickets.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  // the demo stands on one moment, so the countdown is the same each time
  const NOW = Date.parse("2026-11-22T03:00:00Z");
  const ticketsApi = useTickets(mockTicketsApi);

  const money = (n: number) =>
    new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(n);
  const fmt = (o: Intl.DateTimeFormatOptions) => (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", ...o }).format(Date.parse(iso));
  const day = fmt({ weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const clock = fmt({ hour: "2-digit", minute: "2-digit" });

  let count = $state(2);
  let zone = $state("middle");
  let problem = $state("");
  let busy = $state(false);
  function onBest() {
    problem = ticketsApi.pickBest(zone, Number(count));
  }
  async function onBuy() {
    busy = true;
    problem = await ticketsApi.buy();
    busy = false;
  }
</script>

<div class="tix">
  {#if ticketsApi.show}
    <BlessCountdownBanner
      to={ticketsApi.show.starts}
      title={`${ticketsApi.show.title}, ${ticketsApi.show.venue}`}
      now={NOW}
      locale="en-GB"
    />
  {/if}
  {#if ticketsApi.tickets.length}
    <BlessAlert color="success" title="Your tickets">
      We also sent them by email. Show the code at the door.
    </BlessAlert>
    <div class="tix__tickets">
      {#each ticketsApi.tickets as t (t.code)}
        <BlessTicket
          event={ticketsApi.show!.title}
          subtitle={ticketsApi.show!.venue}
          date={day(ticketsApi.show!.starts)}
          time={clock(ticketsApi.show!.starts)}
          seat={t.seat}
          holder="Sari Lestari"
          code={t.code}
        />
      {/each}
    </div>
    <div>
      <BlessButton
        variant="outline"
        onclick={() => {
          ticketsApi.tickets = [];
        }}
      >
        Buy more seats
      </BlessButton>
    </div>
  {:else if ticketsApi.show}
    <div class="tix__body">
      <section class="tix__map" aria-labelledby="tix-seats">
        <BlessText id="tix-seats" as="h2" size="md" weight="bold">Pick your seats</BlessText>
        <form
          class="tix__best"
          onsubmit={(e) => {
            e.preventDefault();
            onBest();
          }}
        >
          <BlessField label="Seats">
            <BlessSelect
              bind:value={count}
              options={[1, 2, 3, 4].map((n) => ({ value: n, label: String(n) }))}
            />
          </BlessField>
          <BlessField label="Zone">
            <BlessSelect
              bind:value={zone}
              options={ticketsApi.zones.map((z) => ({
                value: z.key,
                label: `${z.label}, ${money(z.price)}`,
              }))}
            />
          </BlessField>
          <BlessButton type="submit" variant="outline">Find the best seats</BlessButton>
        </form>
        <BlessSeatPicker
          bind:value={ticketsApi.chosen}
          rows={ticketsApi.rows}
          zones={ticketsApi.zones}
          max={4}
          currency="IDR"
          locale="en-GB"
        />
      </section>
      <aside class="tix__sum" aria-labelledby="tix-sum">
        <BlessText id="tix-sum" as="h2" size="md" weight="bold">Your order</BlessText>
        {#if problem}
          <BlessAlert color="danger" title="Not done">{problem}</BlessAlert>
        {/if}
        <BlessDescriptions
          items={[
            {
              label: "Seats",
              value: ticketsApi.chosen.length ? ticketsApi.chosen.join(", ") : "None yet",
            },
            { label: "Tickets", value: money(ticketsApi.price) },
            { label: "Service fee", value: money(ticketsApi.charge) },
            { label: "Total", value: money(ticketsApi.price + ticketsApi.charge) },
          ]}
        />
        <BlessButton disabled={!ticketsApi.chosen.length} loading={busy} onclick={onBuy}>
          Pay {money(ticketsApi.price + ticketsApi.charge)}
        </BlessButton>
        <BlessText as="p" size="sm" muted>At most 4 seats for each person.</BlessText>
      </aside>
    </div>
  {:else}
    <BlessText as="p" muted>Loading…</BlessText>
  {/if}
</div>

<style>
  .tix {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .tix__body {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(16rem, 1fr);
    gap: var(--bless-space-8);
    align-items: start;
  }
  .tix__map,
  .tix__sum {
    display: grid;
    gap: var(--bless-space-4);
    align-content: start;
    min-width: 0;
  }
  .tix__best {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: var(--bless-space-3);
  }
  .tix__tickets {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
    gap: var(--bless-space-4);
  }
  @media (max-width: 760px) {
    .tix {
      padding-inline: var(--bless-space-4);
    }
    .tix__body {
      grid-template-columns: 1fr;
    }
  }
</style>
