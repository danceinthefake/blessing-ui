<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMeetingRoom {
    id: string;
    name: string;
    seats?: number;
  }

  export interface BlessRoomSlot {
    room: string;
    /** "HH:MM" on the 24-hour clock */
    start: string;
    end: string;
    title?: string;
  }

  export interface BlessRoomBookingLabels {
    caption: string;
    room: string;
    seats: (n: number) => string;
    free: (room: string, time: string) => string;
    busy: string;
    pick: string;
    chosen: (room: string, start: string, end: string) => string;
    book: string;
  }

  export interface BlessRoomBookingProps extends BlessExpressionOptions {
    rooms: BlessMeetingRoom[];
    bookings?: BlessRoomSlot[];
    /** the first and the last hour of the day, as whole hours */
    from?: number;
    to?: number;
    /** the time that the person picks; a second click later in the same room makes it longer */
    value?: BlessRoomSlot | null;
    onchange?: (value: BlessRoomSlot | null) => void;
    onbook?: (slot: BlessRoomSlot) => void;
    labels?: Partial<BlessRoomBookingLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRoomBooking.css";

  const EMPTY_BOOKINGS: BlessRoomSlot[] = [];
  const STEP = 30;

  let {
    expression,
    expressionMotion,
    rooms,
    bookings = EMPTY_BOOKINGS,
    from = 8,
    to = 18,
    value = $bindable<BlessRoomSlot | null>(null),
    onchange,
    onbook,
    labels,
    class: className = "",
    ...rest
  }: BlessRoomBookingProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRoomBooking");
  const text = $derived<BlessRoomBookingLabels>({
    caption: "Rooms and times",
    room: "Room",
    seats: (n: number) => `${n} seats`,
    free: (r: string, t: string) => `${r}, ${t}, free`,
    busy: "Booked",
    pick: "Pick a free time.",
    chosen: (r: string, s: string, e: string) => `${r}, ${s}–${e}`,
    book: "Book",
    ...(pack() as Partial<BlessRoomBookingLabels>),
    ...labels,
  });

  function min(t: string) {
    const [h, m] = t.split(":").map(Number);
    return h! * 60 + (m ?? 0);
  }

  function hhmm(m: number) {
    return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  }

  const hours = $derived(Array.from({ length: to - from }, (_, i) => hhmm((from + i) * 60)));

  const slots = $derived(
    Array.from({ length: ((to - from) * 60) / STEP }, (_, i) => from * 60 + i * STEP),
  );

  type Cell = { at: number; span: number; booking?: BlessRoomSlot };

  const rows = $derived(
    rooms.map((room) => {
      const cells: Cell[] = [];
      for (let i = 0; i < slots.length;) {
        const at = slots[i]!;
        const b = bookings.find((x) => x.room === room.id && min(x.start) <= at && min(x.end) > at);
        const span = b ? Math.max(1, Math.ceil((min(b.end) - at) / STEP)) : 1;
        cells.push({ at, span: Math.min(span, slots.length - i), booking: b });
        i += span;
      }
      return { room, cells };
    }),
  );

  function busy(room: string, a: number, b: number) {
    return bookings.some((x) => x.room === room && min(x.start) < b && min(x.end) > a);
  }

  function isPicked(room: string, at: number) {
    return !!value && value.room === room && min(value.start) <= at && min(value.end) > at;
  }

  function pick(room: string, at: number) {
    const p = value;
    const next: BlessRoomSlot =
      p && p.room === room && at >= min(p.end) && !busy(room, min(p.start), at + STEP)
        ? { ...p, end: hhmm(at + STEP) }
        : { room, start: hhmm(at), end: hhmm(at + STEP) };
    value = next;
    onchange?.(next);
  }

  function roomName(id: string) {
    return rooms.find((r) => r.id === id)?.name ?? id;
  }
</script>

<div class={["bless-rooms", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
  <div class="bless-rooms__scroll" tabindex="0" role="group" aria-label={text.caption}>
    <table class="bless-rooms__table">
      <caption class="bless-sr">{text.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{text.room}</th>
          {#each hours as h (h)}
            <th scope="col" colspan="2">{h}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as r (r.room.id)}
          <tr>
            <th scope="row">
              <span class="bless-rooms__name">{r.room.name}</span>
              {#if r.room.seats}
                <span class="bless-rooms__seats">{text.seats(r.room.seats)}</span>
              {/if}
            </th>
            {#each r.cells as c (c.at)}
              {#if c.booking}
                <td colspan={c.span} class="bless-rooms__busy">
                  <span class="bless-rooms__title">{c.booking.title || text.busy}</span>
                  <span class="bless-sr">{c.booking.start}–{c.booking.end}</span>
                </td>
              {:else}
                <td class="bless-rooms__free">
                  <button
                    type="button"
                    aria-pressed={isPicked(r.room.id, c.at)}
                    aria-label={text.free(r.room.name, hhmm(c.at))}
                    onclick={() => pick(r.room.id, c.at)}
                  ></button>
                </td>
              {/if}
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <div class="bless-rooms__foot">
    <span role="status">
      {value ? text.chosen(roomName(value.room), value.start, value.end) : text.pick}
    </span>
    {#if value}
      {@const picked = value}
      <button type="button" class="bless-rooms__book" onclick={() => onbook?.(picked)}>
        {text.book}
      </button>
    {/if}
  </div>
</div>
