<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTimezonePickerProps extends BlessExpressionOptions {
    zones?: string[];
    at?: Date;
    detect?: boolean;
    placeholder?: string;
    value?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { allZones, localZone, zoneOptions } from "@blessing-ui/core/helpers/timezone";
  import BlessCombobox from "./BlessCombobox.svelte";

  let {
    expression,
    expressionMotion,
    zones,
    at,
    detect,
    placeholder = "Search a city or an offset",
    value = $bindable<string | undefined>(),
    ...rest
  }: BlessTimezonePickerProps = $props();

  let mounted = $state(false);

  const options = $derived(
    zoneOptions(zones ?? (mounted ? allZones() : value ? [value] : []), at ?? new Date()),
  );

  $effect(() => {
    if (typeof window === "undefined") return;
    mounted = true;
    if (detect && !value) {
      const z = localZone();
      if (options.some((o) => o.value === z)) value = z;
    }
  });
</script>

<BlessCombobox bind:value {options} {placeholder} {...rest} {expression} {expressionMotion} />
