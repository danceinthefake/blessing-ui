---
title: WeatherForecast
---

# WeatherForecast

Periksa prakiraan cuaca beberapa hari ke depan.

<Demo lang="en">
  <WeatherForecastBasic />
  <template #code>

<<< ../../demos/WeatherForecastBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan lokasi di `place` dan satuan suhu di `unit`. Bandingkan kondisi saat ini dengan prakiraan di `days`.

```ts
import { BlessWeatherForecast } from "blessing-ui";
```

## API

<PropsTable name="BlessWeatherForecast" />

<script setup>
import WeatherForecastBasic from "../../demos/WeatherForecastBasic.svelte?island";
</script>
