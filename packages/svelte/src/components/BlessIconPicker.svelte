<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPickIcon {
    name: string;
    path: string | string[];
    keywords?: string[];
  }

  export interface BlessIconPickerLabels {
    search: string;
    group: string;
    none: string;
    count: (n: number) => string;
  }

  export interface BlessIconPickerProps extends BlessExpressionOptions {
    icons: BlessPickIcon[];
    viewBox?: string;
    stroke?: boolean;
    value?: string | undefined;
    labels?: Partial<BlessIconPickerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/components/BlessIconPicker.css";

  let {
    expression,
    expressionMotion,
    icons,
    viewBox = "0 0 24 24",
    stroke = false,
    value = $bindable<string | undefined>(undefined),
    labels,
    class: className = "",
    ...rest
  }: BlessIconPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessIconPicker");
  const text = $derived<BlessIconPickerLabels>({
    search: "Search icons",
    group: "Icons",
    none: "No icon matches",
    count: (n: number) => `${n} icons`,
    ...(pack() as Partial<BlessIconPickerLabels>),
    ...labels,
  });

  const uid = $props.id();
  let query = $state("");

  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return q
      ? icons.filter((i) =>
          [i.name, ...(i.keywords ?? [])].some((w) => w.toLowerCase().includes(q)),
        )
      : icons;
  });

  const paths = (i: BlessPickIcon) => (Array.isArray(i.path) ? i.path : [i.path]);
</script>

<div
  class={["bless-iconpick", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <BlessInput
    bind:value={query}
    type="search"
    size="sm"
    aria-label={text.search}
    placeholder={text.search}
  />
  <p class="bless-iconpick__count" role="status">
    {shown.length ? text.count(shown.length) : text.none}
  </p>
  <div class="bless-iconpick__grid" role="radiogroup" aria-label={text.group}>
    {#each shown as i (i.name)}
      <label class="bless-iconpick__icon" title={i.name}>
        <input
          type="radio"
          class="bless-iconpick__input"
          name={`${uid}-icon`}
          value={i.name}
          checked={value === i.name}
          aria-label={i.name}
          onchange={() => (value = i.name)}
        />
        <svg
          {viewBox}
          class={["bless-iconpick__svg", stroke ? "is-stroke" : ""].filter(Boolean).join(" ")}
          aria-hidden="true"
        >
          {#each paths(i) as d, k (k)}
            <path {d} />
          {/each}
        </svg>
      </label>
    {/each}
  </div>
</div>
