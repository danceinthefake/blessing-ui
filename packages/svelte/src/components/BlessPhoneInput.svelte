<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessCountry } from "@blessing-ui/core/helpers/phone";

  export interface BlessPhoneInputLabels {
    country: string;
    number: string;
  }

  export interface BlessPhoneInputProps extends BlessExpressionOptions {
    countries?: BlessCountry[];
    defaultCountry?: string;
    locale?: string;
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    labels?: Partial<BlessPhoneInputLabels>;
    value?: string;
    country?: string;
    onchange?: (value: string) => void;
    class?: string;
    "aria-label"?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import {
    COUNTRIES,
    joinPhone,
    nationalDigits,
    splitPhone,
  } from "@blessing-ui/core/helpers/phone";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessInputGroup from "./BlessInputGroup.svelte";
  import BlessSelect from "./BlessSelect.svelte";

  let {
    expression,
    expressionMotion,
    countries = COUNTRIES,
    defaultCountry = "US",
    locale,
    size = "md",
    disabled = false,
    labels,
    value = $bindable(""),
    country = $bindable<string | undefined>(undefined),
    onchange,
    class: className = "",
    "aria-label": ariaLabel,
    ...rest
  }: BlessPhoneInputProps = $props();

  const pack = useLabelPack("BlessPhoneInput");
  const text = $derived<BlessPhoneInputLabels>({
    country: "Country code",
    number: "Phone number",
    ...(pack() as Partial<BlessPhoneInputLabels>),
    ...labels,
  });

  let named = $state(false);
  $effect(() => {
    named = true;
  });

  const names = $derived.by(() => {
    if (!named) return undefined;
    try {
      return new Intl.DisplayNames(locale, { type: "region" });
    } catch {
      return undefined;
    }
  });

  const options = $derived(
    countries.map((c) => ({
      value: c.code,
      label: `${names?.of(c.code) ?? c.code} (+${c.dial})`,
    })),
  );

  const current = $derived(
    countries.find((c) => c.code === country) ??
      countries.find((c) => c.code === defaultCountry) ??
      countries[0]!,
  );

  let national = $state("");

  function read(v: string) {
    const s = splitPhone(v, countries, country ?? defaultCountry);
    if (!s) {
      national = v ? national : "";
      return;
    }
    national = s.national;
    country = s.country.code;
  }

  read(value);
  $effect(() => {
    const v = value;
    const joined = joinPhone(current.dial, national);
    if (v !== joined) read(v);
  });

  function onNumber(v: string | number | undefined) {
    national = nationalDigits(String(v ?? ""), current.dial);
    value = joinPhone(current.dial, national);
    onchange?.(value);
  }
  function onCountry(c: string | number | undefined) {
    country = c === undefined ? undefined : String(c);
    const dial = countries.find((x) => x.code === c)?.dial ?? current.dial;
    national = nationalDigits(national, dial);
    value = joinPhone(dial, national);
    onchange?.(value);
  }
</script>

<BlessInputGroup
  class={["bless-phone", className].filter(Boolean).join(" ")}
  {size}
  {disabled}
  {expression}
  {expressionMotion}
>
  {#snippet prefix()}
    <BlessSelect
      value={current.code}
      {options}
      {size}
      aria-label={text.country}
      onchange={onCountry}
    />
  {/snippet}
  <BlessInput
    {...rest}
    value={national}
    type="tel"
    inputmode="tel"
    autocomplete="tel-national"
    {size}
    aria-label={ariaLabel ?? text.number}
    onchange={onNumber}
  />
</BlessInputGroup>
