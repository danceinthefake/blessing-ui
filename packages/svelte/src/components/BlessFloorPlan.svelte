<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessRoom {
    id: string;
    name: string;
    /** the place on the plan grid, in cells from the top left */
    x: number;
    y: number;
    /** the size in cells */
    w: number;
    h: number;
  }

  export interface BlessRoomDevice {
    id: string;
    name: string;
    room: string;
    on?: boolean;
    /** an emoji or a short text */
    icon?: string;
  }

  export interface BlessFloorPlanLabels {
    title: string;
    devices: (count: number, on: number) => string;
  }

  export interface BlessFloorPlanProps extends BlessExpressionOptions {
    rooms: BlessRoom[];
    devices?: BlessRoomDevice[];
    /** the number of grid columns of the plan */
    columns?: number;
    /** the id of the open room */
    value?: string;
    labels?: Partial<BlessFloorPlanLabels>;
    class?: string;
    onchange?: (roomId: string | undefined) => void;
    room?: Snippet<[{ room: BlessRoom; devices: BlessRoomDevice[] }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFloorPlan.css";

  let {
    expression,
    expressionMotion,
    rooms,
    devices = [],
    columns = 12,
    value = $bindable<string | undefined>(undefined),
    labels,
    class: className = "",
    onchange,
    room,
    ...rest
  }: BlessFloorPlanProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFloorPlan");
  const text = $derived<BlessFloorPlanLabels>({
    title: "Floor plan",
    devices: (n: number, on: number) =>
      n === 0 ? "No devices" : `${n} ${n === 1 ? "device" : "devices"}, ${on} on`,
    ...(pack() as Partial<BlessFloorPlanLabels>),
    ...labels,
  });

  const activeRoom = $derived(rooms.find((r) => r.id === value));

  function inRoom(id: string): BlessRoomDevice[] {
    return devices.filter((d) => d.room === id);
  }

  function selectRoom(id: string) {
    const next = value === id ? undefined : id;
    value = next;
    onchange?.(next);
  }
</script>

<section
  class={["bless-floorplan", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-floorplan__grid" style:--_cols={columns}>
    {#each rooms as r (r.id)}
      {@const roomDevices = inRoom(r.id)}
      <button
        type="button"
        class="bless-floorplan__room"
        aria-pressed={value === r.id}
        style:grid-column={`${r.x + 1} / span ${r.w}`}
        style:grid-row={`${r.y + 1} / span ${r.h}`}
        onclick={() => selectRoom(r.id)}
      >
        <span class="bless-floorplan__name">{r.name}</span>
        <span class="bless-floorplan__count">
          {text.devices(roomDevices.length, roomDevices.filter((d) => d.on).length)}
        </span>
        <span class="bless-floorplan__icons" aria-hidden="true">
          {#each roomDevices as d (d.id)}
            <span class={d.on ? "is-on" : undefined}>{d.icon ?? "•"}</span>
          {/each}
        </span>
      </button>
    {/each}
  </div>
  {#if activeRoom && room}
    <div class="bless-floorplan__detail">
      {@render room({ room: activeRoom, devices: inRoom(activeRoom.id) })}
    </div>
  {/if}
</section>
