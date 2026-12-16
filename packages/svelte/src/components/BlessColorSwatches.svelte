<script module lang="ts">
  export interface BlessColorSwatch {
    /** any CSS color */
    value: string;
    /** the name that screen readers say, for example "Pink"; default: the value */
    label?: string;
  }

  export interface BlessColorSwatchesLabels {
    label: string;
  }

  export interface BlessColorSwatchesProps {
    /** the colors: a CSS color, or `{ value, label }` so a screen reader says a name, not a code */
    swatches: (string | BlessColorSwatch)[];
    size?: "sm" | "md";
    disabled?: boolean;
    value?: string | null;
    labels?: Partial<BlessColorSwatchesLabels>;
    class?: string;
    onchange?: (value: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessColorSwatches.css";

  let {
    swatches,
    size = "md",
    disabled = false,
    value = $bindable<string | null>(null),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessColorSwatchesProps = $props();

  const pack = useLabelPack("BlessColorSwatches");
  const text = $derived<BlessColorSwatchesLabels>({
    label: "Colors",
    ...(pack() as Partial<BlessColorSwatchesLabels>),
    ...labels,
  });

  const name = $props.id();
  const list = $derived(
    swatches.map((s) =>
      typeof s === "string" ? { value: s, label: s } : { label: s.value, ...s },
    ),
  );

  const same = (a: string | null, b: string) => !!a && a.toLowerCase() === b.toLowerCase();

  function selectSwatch(next: string) {
    value = next;
    onchange?.(next);
  }
</script>

<div
  class={["bless-swatches", `bless-swatches--${size}`, className].filter(Boolean).join(" ")}
  role="radiogroup"
  aria-label={text.label}
  {...rest}
>
  {#each list as s (s.value)}
    <label
      class={["bless-swatches__swatch", same(value, s.value) ? "bless-swatches__swatch--on" : ""]
        .filter(Boolean)
        .join(" ")}
      style="--_c:{s.value}"
      title={s.label}
    >
      <input
        type="radio"
        class="bless-swatches__input"
        {name}
        value={s.value}
        checked={same(value, s.value)}
        {disabled}
        aria-label={s.label}
        onchange={() => selectSwatch(s.value)}
      />
    </label>
  {/each}
</div>
