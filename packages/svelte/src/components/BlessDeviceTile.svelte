<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDeviceTileLabels {
    on: string;
    off: string;
    offline: string;
    power: (name: string) => string;
  }

  export interface BlessDeviceTileProps extends BlessExpressionOptions {
    name: string;
    room?: string;
    icon?: string;
    reading?: string;
    offline?: boolean;
    sensor?: boolean;
    on?: boolean;
    labels?: Partial<BlessDeviceTileLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSwitch from "./BlessSwitch.svelte";
  import "@blessing-ui/core/styles/components/BlessDeviceTile.css";

  let {
    expression,
    expressionMotion,
    name,
    room,
    icon,
    reading,
    offline = false,
    sensor = false,
    on = $bindable(false),
    labels,
    class: className = "",
    ...rest
  }: BlessDeviceTileProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDeviceTile");
  const text = $derived<BlessDeviceTileLabels>({
    on: "On",
    off: "Off",
    offline: "Offline",
    power: (n: string) => `Power, ${n}`,
    ...(pack() as Partial<BlessDeviceTileLabels>),
    ...labels,
  });

  const state = $derived(offline ? text.offline : sensor ? "" : on ? text.on : text.off);
</script>

<article
  class={[
    "bless-device",
    on && !offline && !sensor ? "is-on" : "",
    offline ? "is-offline" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-device__top">
    {#if icon}
      <span class="bless-device__icon" aria-hidden="true">{icon}</span>
    {/if}
    {#if !sensor}
      <BlessSwitch bind:checked={on} disabled={offline} aria-label={text.power(name)} size="sm" />
    {/if}
  </div>
  <h3 class="bless-device__name">{name}</h3>
  {#if room}
    <p class="bless-device__room">{room}</p>
  {/if}
  <p class="bless-device__status">
    {#if state}
      <span class="bless-device__state">{state}</span>
    {/if}
    {#if state && reading && !offline}
      {" "}·{" "}
    {/if}
    {#if reading && !offline}
      <span class="bless-device__reading">{reading}</span>
    {/if}
  </p>
</article>
