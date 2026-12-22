<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessAddressField = "line1" | "line2" | "city" | "region" | "postal";

  export interface BlessAddress {
    /** an ISO 3166 code, for example `ID` */
    country: string;
    line1?: string;
    line2?: string;
    city?: string;
    region?: string;
    postal?: string;
  }

  /** the rows of fields of a country, and the label keys of its region and postal code */
  export interface BlessAddressFormat {
    rows: BlessAddressField[][];
    region?: "state" | "province" | "prefecture" | "county";
    postal?: "zip" | "postcode" | "postal";
  }

  export interface BlessAddressFieldsLabels {
    country: string;
    line1: string;
    line2: string;
    city: string;
    state: string;
    province: string;
    prefecture: string;
    county: string;
    zip: string;
    postcode: string;
    postal: string;
  }

  export interface BlessAddressFieldsProps extends BlessExpressionOptions {
    value?: BlessAddress;
    /** the countries to offer, as ISO codes */
    countries?: string[];
    /** more formats, or changes to the built-in ones, by country code */
    formats?: Record<string, BlessAddressFormat>;
    /** the language of the country names, for example `id` */
    locale?: string;
    /** names the group of fields */
    label?: string;
    labels?: Partial<BlessAddressFieldsLabels>;
    class?: string;
    onchange?: (value: BlessAddress) => void;
    [key: string]: unknown;
  }

  /** A short table of common formats; pass `formats` to add or change a country. */
  export const addressFormats: Record<string, BlessAddressFormat> = {
    US: {
      rows: [["line1"], ["line2"], ["city", "region", "postal"]],
      region: "state",
      postal: "zip",
    },
    CA: {
      rows: [["line1"], ["line2"], ["city", "region", "postal"]],
      region: "province",
      postal: "postal",
    },
    ID: {
      rows: [["line1"], ["line2"], ["city", "region"], ["postal"]],
      region: "province",
      postal: "postal",
    },
    GB: { rows: [["line1"], ["line2"], ["city"], ["postal"]], postal: "postcode" },
    DE: { rows: [["line1"], ["line2"], ["postal", "city"]], postal: "postal" },
    FR: { rows: [["line1"], ["line2"], ["postal", "city"]], postal: "postal" },
    JP: {
      rows: [["postal"], ["region", "city"], ["line1"], ["line2"]],
      region: "prefecture",
      postal: "postal",
    },
    "*": {
      rows: [["line1"], ["line2"], ["city", "region"], ["postal"]],
      region: "province",
      postal: "postal",
    },
  };
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessAddressFields.css";

  const AUTO: Record<
    BlessAddressField,
    "address-line1" | "address-line2" | "address-level2" | "address-level1" | "postal-code"
  > = {
    line1: "address-line1",
    line2: "address-line2",
    city: "address-level2",
    region: "address-level1",
    postal: "postal-code",
  };

  let {
    expression,
    expressionMotion,
    value = $bindable<BlessAddress>({ country: "ID" }),
    countries = ["ID", "US", "GB", "DE", "FR", "JP", "CA"],
    formats,
    locale = "en",
    label = "Address",
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessAddressFieldsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAddressFields");
  const text = $derived<BlessAddressFieldsLabels>({
    country: "Country",
    line1: "Street and number",
    line2: "Apartment, floor, or building (optional)",
    city: "City",
    state: "State",
    province: "Province",
    prefecture: "Prefecture",
    county: "County",
    zip: "ZIP code",
    postcode: "Postcode",
    postal: "Postal code",
    ...(pack() as Partial<BlessAddressFieldsLabels>),
    ...labels,
  });

  const names = $derived(new Intl.DisplayNames(locale, { type: "region" }));
  const format = $derived.by(() => {
    const all = { ...addressFormats, ...formats };
    return all[value.country] ?? all["*"]!;
  });

  function fieldLabel(field: BlessAddressField): string {
    if (field === "region") return text[format.region ?? "province"];
    if (field === "postal") return text[format.postal ?? "postal"];
    return text[field];
  }

  function updateAddress(patch: Partial<BlessAddress>) {
    const next: BlessAddress = { ...value, ...patch };
    value = next;
    onchange?.(next);
  }
</script>

<fieldset
  class={["bless-address", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <legend class="bless-address__legend">{label}</legend>
  <div class="bless-address__row">
    <label class="bless-address__field">
      <span class="bless-address__label">{text.country}</span>
      <select
        class="bless-address__input"
        autocomplete="country"
        value={value.country}
        onchange={(e) => updateAddress({ country: e.currentTarget.value })}
      >
        {#each countries as c (c)}
          <option value={c}>{names.of(c)}</option>
        {/each}
      </select>
    </label>
  </div>
  {#each format.rows as row, r (r)}
    <div class="bless-address__row">
      {#each row as f (f)}
        <label class={`bless-address__field is-${f}`}>
          <span class="bless-address__label">{fieldLabel(f)}</span>
          <input
            class="bless-address__input"
            autocomplete={AUTO[f]}
            value={value[f] ?? ""}
            required={f !== "line2" || undefined}
            oninput={(e) => updateAddress({ [f]: e.currentTarget.value })}
          />
        </label>
      {/each}
    </div>
  {/each}
</fieldset>
