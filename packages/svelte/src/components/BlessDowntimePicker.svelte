<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDowntimeReason {
    id: string;
    label: string;
    /** a planned stop, such as a break, or an unplanned one, such as a jam */
    planned?: boolean;
    /** an emoji or a short text */
    icon?: string;
  }

  export interface BlessDowntimePickerLabels {
    title: (machine: string) => string;
    unplanned: string;
    planned: string;
    note: string;
    save: string;
  }

  export interface BlessDowntimePickerProps extends BlessExpressionOptions {
    reasons: BlessDowntimeReason[];
    /** the selected reason id */
    value?: string;
    /** the machine or the station, for the title */
    machine?: string;
    labels?: Partial<BlessDowntimePickerLabels>;
    class?: string;
    onsave?: (reason: string, note: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessDowntimePicker.css";

  let {
    expression,
    expressionMotion,
    reasons,
    value = $bindable<string | undefined>(undefined),
    machine,
    labels,
    class: className = "",
    onsave,
    ...rest
  }: BlessDowntimePickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDowntimePicker");
  const uid = $props.id();
  let note = $state("");

  const text = $derived<BlessDowntimePickerLabels>({
    title: (m: string) => (m ? `Why did ${m} stop?` : "Why did it stop?"),
    unplanned: "Unplanned",
    planned: "Planned",
    note: "A note (optional)",
    save: "Save the reason",
    ...(pack() as Partial<BlessDowntimePickerLabels>),
    ...labels,
  });

  const groups = $derived(
    [
      {
        key: "unplanned",
        title: text.unplanned,
        list: reasons.filter((r) => !r.planned),
      },
      {
        key: "planned",
        title: text.planned,
        list: reasons.filter((r) => r.planned),
      },
    ].filter((g) => g.list.length > 0),
  );

  function save(e: SubmitEvent) {
    e.preventDefault();
    if (!value) return;
    const reason = value;
    const trimmed = note.trim();
    note = "";
    onsave?.(reason, trimmed);
  }
</script>

<form
  class={["bless-downtime", className].filter(Boolean).join(" ")}
  aria-labelledby={`${uid}-title`}
  onsubmit={save}
  {...rest}
  {...expressionFrame()}
>
  <p id={`${uid}-title`} class="bless-downtime__title">{text.title(machine ?? "")}</p>
  {#each groups as g (g.key)}
    <fieldset class={`bless-downtime__group is-${g.key}`}>
      <legend class="bless-downtime__legend">{g.title}</legend>
      <div class="bless-downtime__grid">
        {#each g.list as r (r.id)}
          <label class="bless-downtime__reason">
            <input bind:group={value} type="radio" name={`${uid}-reason`} value={r.id} />
            {#if r.icon}
              <span class="bless-downtime__icon" aria-hidden="true">{r.icon}</span>
            {/if}
            <span>{r.label}</span>
          </label>
        {/each}
      </div>
    </fieldset>
  {/each}
  <label class="bless-downtime__note">
    <span>{text.note}</span>
    <input bind:value={note} />
  </label>
  <BlessButton type="submit" disabled={!value}>{text.save}</BlessButton>
</form>
