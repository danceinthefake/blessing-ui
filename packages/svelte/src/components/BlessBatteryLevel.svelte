<script module lang="ts">
  export interface BlessBatteryLevelLabels {
    battery: string;
    charging: string;
    low: string;
  }

  export interface BlessBatteryLevelProps {
    /** the charge, 0 to 100 */
    level: number;
    charging?: boolean;
    /** at or below this level, the battery is low */
    low?: number;
    /** what the battery is in, for example "Door sensor" */
    label?: string;
    labels?: Partial<BlessBatteryLevelLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBatteryLevel.css";

  let {
    level,
    charging = false,
    low = 20,
    label,
    labels,
    class: className = "",
    ...rest
  }: BlessBatteryLevelProps = $props();

  const pack = useLabelPack("BlessBatteryLevel");
  const text = $derived<BlessBatteryLevelLabels>({
    battery: "Battery",
    charging: "Charging",
    low: "Low",
    ...(pack() as Partial<BlessBatteryLevelLabels>),
    ...labels,
  });

  const value = $derived(Math.round(Math.min(100, Math.max(0, level))));
  const isLow = $derived(!charging && value <= low);
  const words = $derived(
    [`${value}%`, charging && text.charging, isLow && text.low].filter(Boolean).join(", "),
  );
</script>

<span
  class={["bless-battery", isLow ? "is-low" : "", charging ? "is-charging" : "", className]
    .filter(Boolean)
    .join(" ")}
  role="meter"
  aria-valuemin={0}
  aria-valuemax={100}
  aria-valuenow={value}
  aria-valuetext={words}
  aria-label={label ? `${text.battery}, ${label}` : text.battery}
  {...rest}
>
  <span class="bless-battery__body" aria-hidden="true">
    <span class="bless-battery__fill" style={`inline-size:${value}%`}></span>
  </span>
  <span class="bless-battery__text" aria-hidden="true">
    {value}%{#if charging}{" · "}{text.charging}{/if}{#if isLow}{" · "}{text.low}{/if}
  </span>
</span>
