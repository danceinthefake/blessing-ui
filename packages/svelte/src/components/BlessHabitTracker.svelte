<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHabit {
    id: string;
    name: string;
  }

  export interface BlessHabitTrackerLabels {
    habit: string;
    streak: string;
    streakOf: (days: number) => string;
    mark: (habit: string, day: string) => string;
  }

  export interface BlessHabitTrackerProps extends BlessExpressionOptions {
    habits: BlessHabit[];
    /** the done days of each habit, by id */
    done?: Record<string, string[]>;
    /** the number of days to show */
    days?: number;
    /** the last day to show, as YYYY-MM-DD; default: today of the reader */
    end?: string;
    locale?: string;
    labels?: Partial<BlessHabitTrackerLabels>;
    onchange?: (done: Record<string, string[]>) => void;
    class?: string;
    [key: string]: unknown;
  }

  /** The `days` dates that end on `end`, oldest first, as YYYY-MM-DD. */
  export function lastDays(end: string, days: number): string[] {
    const t = Date.parse(`${end}T00:00:00Z`);
    return Array.from({ length: days }, (_, i) =>
      new Date(t - (days - 1 - i) * 86_400_000).toISOString().slice(0, 10),
    );
  }

  /** Days in a row that are done, back from `end`. If `end` is not done yet, the count starts the day before. */
  export function streak(done: Set<string>, end: string): number {
    let t = Date.parse(`${end}T00:00:00Z`);
    const key = () => new Date(t).toISOString().slice(0, 10);
    if (!done.has(key())) t -= 86_400_000;
    let n = 0;
    while (done.has(key())) {
      n++;
      t -= 86_400_000;
    }
    return n;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/check-target.css";
  import "@blessing-ui/core/styles/components/BlessHabitTracker.css";

  let {
    expression,
    expressionMotion,
    habits,
    done = $bindable<Record<string, string[]>>({}),
    days = 7,
    end,
    locale = "en",
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessHabitTrackerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessHabitTracker");
  const text = $derived<BlessHabitTrackerLabels>({
    habit: "Habit",
    streak: "Streak",
    streakOf: (n: number) => `${n} ${n === 1 ? "day" : "days"} in a row`,
    mark: (h: string, d: string) => `${h}, ${d}`,
    ...(pack() as Partial<BlessHabitTrackerLabels>),
    ...labels,
  });

  // today of the reader is known only in the browser
  let today = $state<string | undefined>(undefined);
  $effect(() => {
    const d = new Date();
    today = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
      .toISOString()
      .slice(0, 10);
  });

  const last = $derived(end ?? today);
  const dates = $derived(last ? lastDays(last, days) : []);
  const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...o, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
  const sets = $derived(Object.fromEntries(habits.map((h) => [h.id, new Set(done[h.id] ?? [])])));

  function toggle(id: string, day: string) {
    const s = new Set(sets[id]);
    if (s.has(day)) s.delete(day);
    else s.add(day);
    const next: Record<string, string[]> = { ...done, [id]: [...s].sort() };
    done = next;
    onchange?.(next);
  }
</script>

<div class={["bless-habits", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if dates.length && last}
    <table class="bless-habits__table">
      <thead>
        <tr>
          <th scope="col" class="bless-habits__name">{text.habit}</th>
          {#each dates as d (d)}
            <th
              scope="col"
              class={["bless-habits__day", d === last ? "is-end" : ""].filter(Boolean).join(" ")}
            >
              <span>{fmt(d, { weekday: "narrow" })}</span>
              <span class="bless-habits__date">{fmt(d, { day: "numeric" })}</span>
              <span class="bless-sr">{fmt(d, { dateStyle: "full" })}</span>
            </th>
          {/each}
          <th scope="col" class="bless-habits__streak">{text.streak}</th>
        </tr>
      </thead>
      <tbody>
        {#each habits as h (h.id)}
          {@const count = streak(sets[h.id]!, last)}
          <tr>
            <th scope="row" class="bless-habits__name">{h.name}</th>
            {#each dates as d (d)}
              <td class="bless-habits__cell">
                <label class="bless-check-target">
                  <input
                    type="checkbox"
                    class="bless-habits__check"
                    checked={sets[h.id]!.has(d)}
                    aria-label={text.mark(
                      h.name,
                      fmt(d, { weekday: "long", day: "numeric", month: "long" }),
                    )}
                    onchange={() => toggle(h.id, d)}
                  />
                </label>
              </td>
            {/each}
            <td class="bless-habits__streak">
              <span aria-hidden="true">{count}</span>
              <span class="bless-sr">{text.streakOf(count)}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>
