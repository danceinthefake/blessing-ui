<script lang="ts">
import { BlessMapPins, type BlessMapPin } from "blessing-ui";

const pins: BlessMapPin[] = [
  { id: "monas", lat: -6.1754, lng: 106.8272, label: "Monas" },
  { id: "store", lat: -6.1862, lng: 106.8227, label: "Studio store" },
  { id: "kota", lat: -6.1352, lng: 106.8133, label: "Kota Tua" },
  { id: "senayan", lat: -6.2186, lng: 106.8022, label: "Senayan" },
];
let center = $state<[number, number]>([-6.18, 106.82]);
let zoom = $state(12);
let selected = $state<string>();
const picked = $derived(pins.find((p) => p.id === selected));
</script>

<BlessMapPins bind:center={center} bind:zoom={zoom} bind:selected={selected} pins={pins} /><div style="margin-top: 12px">{picked ? `Selected: ${picked.label}` : "Select a pin."}</div>
