<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount, untrack } from "svelte";

  import {
    BlessMapPins,
    BlessPlaceSearch,
    BlessText,
    BlessWeatherForecast,
    BlessWorldClock,
    type BlessPlace,
  } from "blessing-ui";
  import { mockTripApi } from "./api";
  import type { City } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let place = $state<BlessPlace | null>(null);
  let city = $state<City>();
  // the search returns whole cities, so the chosen place is one of them
  let watchingPlace = false;
  $effect(() => {
    const p = place;
    if (!watchingPlace) return void (watchingPlace = true);
    if (p) city = p as City;
  });
  onMount(async () => (city = (await mockTripApi.search("tokyo"))[0]));
  const zones = $derived(
    city
      ? [
          { zone: "Asia/Jakarta", label: "Home" },
          { zone: city.zone, label: city.name },
        ]
      : [],
  );
  let center = $state<[number, number]>([0, 0]);
  let selected = $state<string>();
  let zoom = $state(11);
  let watchingCity = false;
  $effect(() => {
    const c = city;
    if (!watchingCity) return void (watchingCity = true);
    if (c) untrack(() => ((center = c.center), (selected = undefined)));
  });
</script>

<div class="trip">
  <BlessPlaceSearch
    bind:value={place}
    search={mockTripApi.search}
    labels={{ placeholder: "Tokyo, Kyoto, or Jakarta" }}
  />
  {#if city}
    <BlessText as="h2" size="lg" weight="bold" class="trip__city">
      {city.name}, {city.address}
    </BlessText>
    <div class="trip__row">
      <BlessWeatherForecast
        place={city.name}
        temp={city.now.temp}
        weather={city.now.weather}
        humidity={city.now.humidity}
        wind={city.now.wind}
        days={city.days}
      />
      <BlessWorldClock {zones} />
    </div>
    <section aria-labelledby="trip-places">
      <BlessText id="trip-places" as="h3" size="sm" weight="bold">Places to visit</BlessText>
      <BlessMapPins bind:center bind:selected bind:zoom pins={city.pins} height={300} />
    </section>
  {/if}
</div>

<style>
  .trip {
    display: grid;
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    max-width: 960px;
  }
  :global(.trip__city),
  .trip :global(h3.bless-text) {
    margin: 0 0 var(--bless-space-2);
  }
  .trip__row {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: var(--bless-space-6);
    align-items: start;
  }
  @media (max-width: 760px) {
    .trip {
      padding: var(--bless-space-4);
    }
    .trip__row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
