<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessWeather =
    "clear" | "partly-cloudy" | "cloudy" | "rain" | "storm" | "snow" | "fog";

  export interface BlessWeatherDay {
    /** the day as YYYY-MM-DD */
    date: string;
    weather: BlessWeather;
    high: number;
    low: number;
    /** the chance of rain, 0 to 100 */
    rain?: number;
  }

  export type BlessWeatherForecastLabels = Record<BlessWeather, string> & {
    feelsLike: string;
    humidity: string;
    wind: string;
    days: string;
    rainOf: (pct: string) => string;
    range: (low: string, high: string) => string;
  };

  export interface BlessWeatherForecastProps extends BlessExpressionOptions {
    place: string;
    /** the temperature now, in the unit of `unit` */
    temp: number;
    weather: BlessWeather;
    feelsLike?: number;
    humidity?: number;
    /** the wind speed in kilometers per hour */
    wind?: number;
    days?: BlessWeatherDay[];
    unit?: "celsius" | "fahrenheit";
    locale?: string;
    labels?: Partial<BlessWeatherForecastLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessWeatherForecast.css";

  const CLOUD_D = "M14 36h22a8 8 0 0 0 0-16 11 11 0 0 0-21-2 9 9 0 0 0-1 18z";
  const UNDER: Partial<Record<BlessWeather, [string, string]>> = {
    rain: ["M16 36l-2 6M24 36l-2 6M32 36l-2 6", "is-drop"],
    storm: ["M25 30l-5 8h6l-4 8", "is-line"],
    snow: ["M16 38v4M14 40h4M24 38v4M22 40h4M32 38v4M30 40h4", "is-line"],
  };

  let {
    expression,
    expressionMotion,
    place,
    temp,
    weather,
    feelsLike,
    humidity,
    wind,
    days = [],
    unit = "celsius",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessWeatherForecastProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWeatherForecast");
  const text = $derived<BlessWeatherForecastLabels>({
    clear: "Clear",
    "partly-cloudy": "Partly cloudy",
    cloudy: "Cloudy",
    rain: "Rain",
    storm: "Thunderstorm",
    snow: "Snow",
    fog: "Fog",
    feelsLike: "Feels like",
    humidity: "Humidity",
    wind: "Wind",
    days: "Next days",
    rainOf: (p: string) => `${p} rain`,
    range: (l: string, h: string) => `low ${l}, high ${h}`,
    ...(pack() as Partial<BlessWeatherForecastLabels>),
    ...labels,
  });

  const deg = $derived(
    new Intl.NumberFormat(locale, {
      style: "unit",
      unit,
      maximumFractionDigits: 0,
    }),
  );
  const pct = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }),
  );
  const kmh = $derived(
    new Intl.NumberFormat(locale, { style: "unit", unit: "kilometer-per-hour" }),
  );
  const day = $derived(new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }));
  const lo = $derived(days.length ? Math.min(...days.map((d) => d.low)) : 0);
  const hi = $derived(days.length ? Math.max(...days.map((d) => d.high)) : 0);
  const at = (v: number) => ((v - lo) / (hi - lo || 1)) * 100;
</script>

{#snippet sunShapes()}
  <circle cx="24" cy="24" r="8" class="is-sun" />
  <path
    d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4"
    class="is-line"
  />
{/snippet}

{#snippet weatherIcon(kind: BlessWeather, iconClass: string)}
  <svg viewBox="0 0 48 48" aria-hidden="true" class={iconClass}>
    {#if kind === "clear"}
      {@render sunShapes()}
    {:else if kind === "fog"}
      <path d="M8 18h32M6 26h36M10 34h28" class="is-line" />
    {:else if kind === "partly-cloudy"}
      <g transform="translate(-4 -4) scale(.8)">
        {@render sunShapes()}
      </g>
      <g transform="translate(6 6) scale(.85)">
        <path d={CLOUD_D} class="is-cloud" transform="translate(0 0)" />
      </g>
    {:else if kind === "cloudy"}
      <path d={CLOUD_D} class="is-cloud" transform="translate(0 0)" />
    {:else}
      {@const under = UNDER[kind]}
      <path d={CLOUD_D} class="is-cloud" transform="translate(0 -6)" />
      {#if under}
        <path d={under[0]} class={under[1]} />
      {/if}
    {/if}
  </svg>
{/snippet}

<section
  class={["bless-weather", className].filter(Boolean).join(" ")}
  aria-label={place}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-weather__now">
    {@render weatherIcon(weather, "bless-weather__icon is-big")}
    <div class="bless-weather__main">
      <div class="bless-weather__place">{place}</div>
      <div class="bless-weather__temp">{deg.format(temp)}</div>
      <div class="bless-weather__word">{text[weather]}</div>
    </div>
    <dl class="bless-weather__facts">
      {#if feelsLike != null}
        <div>
          <dt>{text.feelsLike}</dt>
          <dd>{deg.format(feelsLike)}</dd>
        </div>
      {/if}
      {#if humidity != null}
        <div>
          <dt>{text.humidity}</dt>
          <dd>{pct.format(humidity / 100)}</dd>
        </div>
      {/if}
      {#if wind != null}
        <div>
          <dt>{text.wind}</dt>
          <dd>{kmh.format(wind)}</dd>
        </div>
      {/if}
    </dl>
  </div>
  {#if days.length}
    <ul class="bless-stagger bless-weather__days" aria-label={text.days} role="list">
      {#each days as d (d.date)}
        <li>
          <div class="bless-weather__day">
            <span class="bless-weather__name">{day.format(new Date(`${d.date}T00:00:00Z`))}</span>
            {@render weatherIcon(d.weather, "bless-weather__icon")}
            <span class="bless-sr">{text[d.weather]}</span>
            <span class="bless-weather__rain">
              {d.rain ? text.rainOf(pct.format(d.rain / 100)) : ""}
            </span>
            <span class="bless-weather__low" aria-hidden="true">{deg.format(d.low)}</span>
            <span class="bless-weather__bar" aria-hidden="true">
              <span style={`inset-inline-start:${at(d.low)}%;inset-inline-end:${100 - at(d.high)}%`}
              ></span>
            </span>
            <span class="bless-weather__high" aria-hidden="true">{deg.format(d.high)}</span>
            <span class="bless-sr">{text.range(deg.format(d.low), deg.format(d.high))}</span>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</section>
