<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSlot {
    time: string;
    disabled?: boolean;
  }

  export interface BlessSlotPickerLabels {
    morning: string;
    afternoon: string;
    evening: string;
    none: string;
  }

  export interface BlessSlotPickerProps extends BlessExpressionOptions {
    slots: (string | BlessSlot)[];
    locale?: string;
    disabled?: boolean;
    labels?: Partial<BlessSlotPickerLabels>;
    value?: string | null;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fmtTime } from "@blessing-ui/core/utils/schedule";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSlotPicker.css";

  let {
    expression,
    expressionMotion,
    slots,
    locale,
    disabled = false,
    labels,
    value = $bindable<string | null>(null),
    class: className = "",
    ...rest
  }: BlessSlotPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSlotPicker");
  const text = $derived<BlessSlotPickerLabels>({
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    none: "No free times",
    ...(pack() as Partial<BlessSlotPickerLabels>),
    ...labels,
  });

  const name = $props.id();

  const minutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return (h ?? 0) * 60 + (m ?? 0);
  };

  const groups = $derived.by(() => {
    const list = slots
      .map((s) => (typeof s === "string" ? { time: s } : s))
      .sort((a, b) => minutes(a.time) - minutes(b.time));
    return (
      [
        ["morning", 0, 720],
        ["afternoon", 720, 1020],
        ["evening", 1020, 1440],
      ] as const
    )
      .map(([key, lo, hi]) => ({
        key,
        slots: list.filter((s) => minutes(s.time) >= lo && minutes(s.time) < hi),
      }))
      .filter((g) => g.slots.length);
  });
</script>

<div class={["bless-slots", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if !groups.length}
    <p class="bless-slots__none">{text.none}</p>
  {/if}
  {#each groups as g (g.key)}
    <fieldset class="bless-slots__group" {disabled}>
      <legend class="bless-slots__legend">{text[g.key]}</legend>
      <div class="bless-slots__grid">
        {#each g.slots as s (s.time)}
          <label
            class={["bless-slots__slot", value === s.time ? "bless-slots__slot--on" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <input
              bind:group={value}
              type="radio"
              class="bless-slots__input"
              {name}
              value={s.time}
              disabled={s.disabled}
            />
            {fmtTime(minutes(s.time), locale)}
          </label>
        {/each}
      </div>
    </fieldset>
  {/each}
</div>
