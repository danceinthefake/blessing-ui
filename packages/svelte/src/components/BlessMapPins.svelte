<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMapPin {
    id: string;
    lat: number;
    lng: number;
    label: string;
  }

  export interface BlessMapPinsLabels {
    map: string;
    choose?: string;
    zoomIn: string;
    zoomOut: string;
    keys: string;
  }

  export interface BlessMapPinsProps extends BlessExpressionOptions {
    center: [number, number];
    zoom?: number;
    selected?: string | undefined;
    pins?: BlessMapPin[];
    height?: number;
    /** a tile URL with {z}, {x}, and {y}; the default is the OpenStreetMap tile server */
    tiles?: string;
    /** the credit that the tile server asks for, as text */
    attribution?: string;
    attributionUrl?: string;
    labels?: Partial<BlessMapPinsLabels>;
    oncenterchange?: (center: [number, number]) => void;
    onzoomchange?: (zoom: number) => void;
    onselect?: (selected: string | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }

  /** Web Mercator (EPSG:3857): a point on the world in pixels at a zoom level, with 256-pixel tiles. */
  export function project(lat: number, lng: number, zoom: number) {
    const size = 256 * 2 ** zoom;
    const s = Math.sin((Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI) / 180);
    return {
      x: ((lng + 180) / 360) * size,
      y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * size,
    };
  }

  /** The opposite of project: pixels at a zoom level back to latitude and longitude. */
  export function unproject(x: number, y: number, zoom: number) {
    const size = 256 * 2 ** zoom;
    const lng = (x / size) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * y) / size;
    return { lat: (180 / Math.PI) * Math.atan(Math.sinh(n)), lng };
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSelect from "./BlessSelect.svelte";
  import { tick } from "svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessMapPins.css";

  const KEYS: Record<string, [number, number]> = {
    ArrowLeft: [-80, 0],
    ArrowRight: [80, 0],
    ArrowUp: [0, -80],
    ArrowDown: [0, 80],
  };

  let {
    expression,
    expressionMotion,
    center = $bindable<[number, number]>(),
    zoom = $bindable(13),
    selected = $bindable<string | undefined>(undefined),
    pins = [],
    height = 360,
    tiles = "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution = "© OpenStreetMap contributors",
    attributionUrl = "https://www.openstreetmap.org/copyright",
    labels,
    oncenterchange,
    onzoomchange,
    onselect,
    class: className = "",
    ...rest
  }: BlessMapPinsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMapPins");
  const text = $derived<BlessMapPinsLabels>({
    map: "Map",
    choose: "Choose a place",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    keys: "Use the arrow keys to move the map.",
    ...(pack() as Partial<BlessMapPinsLabels>),
    ...labels,
  });

  const hint = $props.id();
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const z = $derived(Math.round(Math.min(19, Math.max(1, zoom))));
  const mid = $derived(project(center[0], center[1], z));
  const left = $derived(mid.x - width.value / 2);
  const top = $derived(mid.y - height / 2);

  const tileList = $derived.by(() => {
    const n = 2 ** z;
    const out: { key: string; src: string; x: number; y: number }[] = [];
    for (let ty = Math.floor(top / 256); ty <= Math.floor((top + height) / 256); ty++) {
      if (ty < 0 || ty >= n) continue;
      for (let tx = Math.floor(left / 256); tx <= Math.floor((left + width.value) / 256); tx++) {
        const wx = ((tx % n) + n) % n;
        out.push({
          key: `${z}/${tx}/${ty}`,
          src: tiles
            .replace("{z}", String(z))
            .replace("{x}", String(wx))
            .replace("{y}", String(ty)),
          x: tx * 256 - left,
          y: ty * 256 - top,
        });
      }
    }
    return out;
  });

  const placed = $derived(
    pins.map((p) => {
      const q = project(p.lat, p.lng, z);
      return { ...p, x: q.x - left, y: q.y - top };
    }),
  );

  let drag: { x: number; y: number } | undefined;

  // move the center by a number of pixels on the screen
  function pan(dx: number, dy: number) {
    const c = unproject(mid.x + dx, mid.y + dy, z);
    const next: [number, number] = [c.lat, c.lng];
    center = next;
    oncenterchange?.(next);
  }

  function setZoom(next: number) {
    const clamped = Math.min(19, Math.max(1, next));
    const pin = pins.find((p) => p.id === selected);
    if (pin) centerOn(pin);
    zoom = clamped;
    onzoomchange?.(clamped);
  }

  function centerOn(pin: BlessMapPin) {
    if (center[0] === pin.lat && center[1] === pin.lng) return;
    center = [pin.lat, pin.lng];
    oncenterchange?.(center);
  }

  function choosePin(next: string | undefined) {
    selected = next;
    onselect?.(next);
  }

  function down(e: PointerEvent) {
    if ((e.target as HTMLElement | null)?.closest("button, a")) return;
    drag = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    pan(drag.x - e.clientX, drag.y - e.clientY);
    drag = { x: e.clientX, y: e.clientY };
  }

  function key(e: KeyboardEvent) {
    const d = KEYS[e.key];
    if (d && e.target === e.currentTarget) {
      e.preventDefault();
      pan(...d);
    } else if (e.key === "+" || e.key === "=") {
      setZoom(z + 1);
    } else if (e.key === "-") {
      setZoom(z - 1);
    }
  }
</script>

<div class={["bless-map", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    bind:this={box}
    class="bless-map__view"
    style={`block-size: ${height}px`}
    role="region"
    aria-label={text.map}
    aria-describedby={hint}
    tabindex="0"
    onpointerdown={down}
    onpointermove={move}
    onpointerup={() => (drag = undefined)}
    onpointercancel={() => (drag = undefined)}
    onkeydown={key}
  >
    {#each tileList as t (t.key)}
      <img
        src={t.src}
        alt=""
        draggable="false"
        class="bless-map__tile"
        style={`transform: translate(${t.x}px, ${t.y}px)`}
      />
    {/each}
    {#each placed as p (p.id)}
      <button
        type="button"
        class={["bless-map__pin", selected === p.id ? "is-on" : ""].filter(Boolean).join(" ")}
        style={`transform: translate(${p.x}px, ${p.y}px)`}
        aria-pressed={selected === p.id}
        aria-label={p.label}
        onfocus={async (e) => {
          const pin = e.currentTarget;
          if (!pin.matches(":focus-visible")) return;
          if (p.x >= 16 && p.x <= width.value - 16 && p.y >= 36 && p.y <= height - 48) return;
          centerOn(p);
          // Tab may have scrolled the page to the old coordinates.
          await tick();
          if (pin.matches(":focus")) pin.scrollIntoView({ block: "center", inline: "nearest" });
        }}
        onclick={() => choosePin(selected === p.id ? undefined : p.id)}
      >
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 31C12 31 2 18 2 11a10 10 0 0 1 20 0c0 7-10 20-10 20z" />
          <circle cx="12" cy="11" r="4" />
        </svg>
        {#if selected === p.id}<span class="bless-map__label">{p.label}</span>{/if}
      </button>
    {/each}
    <span id={hint} class="bless-sr">{text.keys}</span>
    <div class="bless-map__zoom">
      <button
        type="button"
        aria-label={text.zoomIn}
        disabled={z >= 19}
        onclick={() => setZoom(z + 1)}
      >
        +
      </button>
      <button
        type="button"
        aria-label={text.zoomOut}
        disabled={z <= 1}
        onclick={() => setZoom(z - 1)}
      >
        −
      </button>
    </div>
    <a class="bless-map__credit" href={attributionUrl} target="_blank" rel="noopener">
      {attribution}
    </a>
  </div>
  {#if pins.length}
    <BlessSelect
      size="lg"
      aria-label={text.choose}
      options={[
        { value: -1, label: text.choose ?? text.map },
        ...pins.map((p, i) => ({ value: i, label: p.label })),
      ]}
      value={pins.findIndex((p) => p.id === selected)}
      onchange={(i) => {
        const pin = pins[i ?? -1];
        if (pin) centerOn(pin);
        choosePin(pin?.id);
      }}
    />
  {/if}
</div>
