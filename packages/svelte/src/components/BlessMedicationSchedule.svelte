<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDose {
    id: string;
    medicine: string;
    amount: string;
    time: string;
    note?: string;
  }

  export interface BlessMedicationScheduleLabels {
    title: string;
    late: string;
    taken: (done: number, total: number) => string;
    mark: (medicine: string, time: string) => string;
  }

  export interface BlessMedicationScheduleProps extends BlessExpressionOptions {
    doses: BlessDose[];
    now?: string;
    taken?: string[];
    labels?: Partial<BlessMedicationScheduleLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessMedicationSchedule.css";

  let {
    expression,
    expressionMotion,
    doses,
    now,
    taken = $bindable<string[]>([]),
    labels,
    class: className = "",
    ...rest
  }: BlessMedicationScheduleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMedicationSchedule");
  const text = $derived<BlessMedicationScheduleLabels>({
    title: "Today's medicine",
    late: "late",
    taken: (d: number, t: number) => `${d} of ${t} doses taken`,
    mark: (m: string, t: string) => `${m} at ${t}`,
    ...(pack() as Partial<BlessMedicationScheduleLabels>),
    ...labels,
  });

  const slots = $derived.by(() => {
    const map = new Map<string, BlessDose[]>();
    for (const d of [...doses].sort((a, b) => a.time.localeCompare(b.time))) {
      map.set(d.time, [...(map.get(d.time) ?? []), d]);
    }
    return [...map.entries()].map(([time, list]) => ({ time, list }));
  });

  const done = $derived(doses.filter((d) => taken.includes(d.id)).length);

  function isTaken(id: string) {
    return taken.includes(id);
  }

  function late(d: BlessDose) {
    return !!now && d.time < now && !isTaken(d.id);
  }

  function set(id: string, on: boolean) {
    taken = on ? [...taken, id] : taken.filter((x) => x !== id);
  }
</script>

<section
  class={["bless-meds", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-meds__summary" role="status">{text.taken(done, doses.length)}</p>
  <div class="bless-meds__track" aria-hidden="true">
    <span style:inline-size={`${doses.length ? (done / doses.length) * 100 : 0}%`}></span>
  </div>
  {#each slots as s (s.time)}
    <div class="bless-meds__slot">
      <h3 class="bless-meds__time">{s.time}</h3>
      {#each s.list as d (d.id)}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
        <label
          class={["bless-meds__dose", isTaken(d.id) ? "is-taken" : "", late(d) ? "is-late" : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <input
            type="checkbox"
            checked={isTaken(d.id)}
            aria-label={text.mark(d.medicine, d.time)}
            onchange={(e) => set(d.id, (e.currentTarget as HTMLInputElement).checked)}
          />
          <span class="bless-meds__main">
            <span class="bless-meds__name">{d.medicine}</span>
            <span class="bless-meds__amount">
              {d.amount}{d.note ? ` · ${d.note}` : ""}
            </span>
          </span>
          {#if late(d)}
            <span class="bless-meds__late">{text.late}</span>
          {/if}
        </label>
      {/each}
    </div>
  {/each}
</section>
