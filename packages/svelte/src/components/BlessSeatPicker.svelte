<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSeat {
    id: string;
    /** the number on the seat; default: its place in the row, from 1 */
    number?: string | number;
    /** the key of its zone */
    zone?: string;
    taken?: boolean;
  }

  export interface BlessSeatRow {
    label: string;
    /** the seats from left to right; `null` is a gap, for example an aisle */
    seats: (BlessSeat | null)[];
  }

  export interface BlessSeatZone {
    key: string;
    label: string;
    price: number;
    color?: string;
  }

  export interface BlessSeatPickerLabels {
    stage: string;
    free: string;
    taken: string;
    chosen: string;
    seat: (row: string, number: string, zone: string, price: string) => string;
    summary: (count: number, total: string) => string;
  }

  export interface BlessSeatPickerProps extends BlessExpressionOptions {
    rows: BlessSeatRow[];
    zones?: BlessSeatZone[];
    /** the most seats in one order; 0 has no limit */
    max?: number;
    currency?: string;
    locale?: string;
    /** the ids of the chosen seats */
    value?: string[];
    labels?: Partial<BlessSeatPickerLabels>;
    onchange?: (value: string[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { chartColor } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSeatPicker.css";

  let {
    expression,
    expressionMotion,
    rows,
    zones = [],
    max = 0,
    currency = "USD",
    locale = "en",
    value = $bindable<string[]>([]),
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessSeatPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSeatPicker");
  const text = $derived<BlessSeatPickerLabels>({
    stage: "Stage",
    free: "Free",
    taken: "Taken",
    chosen: "Chosen",
    seat: (r: string, n: string, z: string, p: string) =>
      `Row ${r}, seat ${n}${z ? `, ${z}` : ""}${p ? `, ${p}` : ""}`,
    summary: (n: number, t: string) => `${n} ${n === 1 ? "seat" : "seats"} · ${t}`,
    ...(pack() as Partial<BlessSeatPickerLabels>),
    ...labels,
  });

  const money = $derived(
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }),
  );

  const all = $derived(rows.flatMap((r) => r.seats.filter((s): s is BlessSeat => !!s)));
  const total = $derived(
    value.reduce((n, id) => {
      const s = all.find((x) => x.id === id);
      return n + (s ? (zoneOf(s)?.price ?? 0) : 0);
    }, 0),
  );
  const full = $derived(max > 0 && value.length >= max);
  const first = $derived(all.find((s) => !s.taken)?.id ?? all[0]?.id);

  // one tab stop for the map; arrow keys move between seats, over gaps
  let focus = $state<string | undefined>(undefined);
  let map = $state<HTMLElement | undefined>();

  function zoneOf(s: BlessSeat) {
    return zones.find((z) => z.key === s.zone);
  }

  function color(s: BlessSeat) {
    const i = zones.findIndex((z) => z.key === s.zone);
    return i < 0 ? "var(--bless-color-text-muted)" : chartColor(zones[i]!.color, i);
  }

  function toggle(s: BlessSeat) {
    if (s.taken) return;
    let next: string[];
    if (value.includes(s.id)) {
      next = value.filter((x) => x !== s.id);
    } else if (!full) {
      next = [...value, s.id];
    } else {
      return;
    }
    value = next;
    onchange?.(next);
  }

  function seatLabel(r: BlessSeatRow, s: BlessSeat, i: number) {
    const z = zoneOf(s);
    const base = text.seat(
      r.label,
      String(s.number ?? r.seats.slice(0, i + 1).filter(Boolean).length),
      z?.label ?? "",
      z ? money.format(z.price) : "",
    );
    return s.taken ? `${base}, ${text.taken}` : base;
  }

  function move(e: KeyboardEvent, r: number, c: number) {
    const dirs: Record<string, [number, number]> = {
      ArrowRight: [0, 1],
      ArrowLeft: [0, -1],
      ArrowDown: [1, 0],
      ArrowUp: [-1, 0],
    };
    const d = dirs[e.key];
    if (!d || !map) return;
    e.preventDefault();
    const rtl = getComputedStyle(map).direction === "rtl";
    const [dr, dc] = [d[0], rtl ? -d[1] : d[1]];
    let [nr, nc] = [r + dr, c + dc];
    while (nr >= 0 && nr < rows.length) {
      const row = rows[nr]!.seats;
      // up and down land on the nearest seat of the next row
      if (dr) nc = Math.min(Math.max(0, c), row.length - 1);
      let seat = row[nc];
      if (dr) {
        for (let k = 1; !seat && k < row.length; k++) seat = row[nc - k] ?? row[nc + k];
      }
      if (seat) {
        const targetId = seat.id;
        focus = targetId;
        tick().then(() => {
          const escaped =
            typeof CSS !== "undefined" && typeof CSS.escape === "function"
              ? CSS.escape(targetId)
              : targetId;
          map?.querySelector<HTMLElement>(`[data-seat="${escaped}"]`)?.focus();
        });
        return;
      }
      if (dr) nr += dr;
      else if (nc < 0 || nc >= row.length) return;
      else nc += dc;
    }
  }
</script>

<div class={["bless-seats", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-seats__stage" aria-hidden="true">{text.stage}</div>
  <div bind:this={map} class="bless-seats__map" role="group" aria-label={text.stage}>
    {#each rows as r, ri (r.label)}
      <div class="bless-seats__row">
        <span class="bless-seats__label" aria-hidden="true">{r.label}</span>
        {#each r.seats as s, ci (s?.id ?? `gap${ci}`)}
          {#if s}
            {@const chosen = value.includes(s.id)}
            {@const textLabel = seatLabel(r, s, ci)}
            <button
              type="button"
              class={["bless-seats__seat", s.taken ? "is-taken" : "", chosen ? "is-chosen" : ""]
                .filter(Boolean)
                .join(" ")}
              style={`--_c:${color(s)}`}
              data-seat={s.id}
              tabindex={(focus ?? first) === s.id ? 0 : -1}
              aria-pressed={chosen}
              aria-disabled={s.taken || (full && !chosen) || undefined}
              aria-label={textLabel}
              title={textLabel}
              onclick={() => toggle(s)}
              onfocus={() => (focus = s.id)}
              onkeydown={(e) => move(e, ri, ci)}
            ></button>
          {:else}
            <span class="bless-seats__gap" aria-hidden="true"></span>
          {/if}
        {/each}
        <span class="bless-seats__label" aria-hidden="true">{r.label}</span>
      </div>
    {/each}
  </div>
  <ul class="bless-seats__legend" aria-hidden="true">
    {#each zones as z, i (z.key)}
      <li>
        <i class="bless-seats__key" style={`--_c:${chartColor(z.color, i)}`}></i>{z.label} ·
        {money.format(z.price)}
      </li>
    {/each}
    <li><i class="bless-seats__key is-taken"></i>{text.taken}</li>
    <li><i class="bless-seats__key is-chosen"></i>{text.chosen}</li>
  </ul>
  <p class="bless-seats__summary" role="status">
    {value.length ? text.summary(value.length, money.format(total)) : ""}
  </p>
</div>
